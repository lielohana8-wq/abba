import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

/**
 * GET /api/ideas?status=&departmentId=&search=&page=&pageSize=&sortBy=&sortOrder=
 */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const status = searchParams.get('status');
  const departmentId = searchParams.get('departmentId');
  const search = searchParams.get('search');
  const campaignId = searchParams.get('campaignId');
  const sortBy = searchParams.get('sortBy') ?? 'createdAt';
  const sortOrder = (searchParams.get('sortOrder') ?? 'desc') as 'asc' | 'desc';
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('pageSize') ?? '12', 10);

  const where: Record<string, unknown> = {
    factoryId: session.factoryId,
  };

  if (status) where.status = status;
  if (departmentId) where.departmentId = departmentId;
  if (campaignId) where.campaignId = campaignId;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [items, total] = await Promise.all([
    prisma.idea.findMany({
      where: where as Parameters<typeof prisma.idea.findMany>[0]['where'],
      include: {
        department: true,
        submittedBy: { select: { id: true, fullName: true, avatarUrl: true } },
        campaign: { select: { id: true, title: true } },
        roi: true,
      },
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.idea.count({ where: where as Parameters<typeof prisma.idea.count>[0]['where'] }),
  ]);

  return NextResponse.json({
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  });
}

/**
 * POST /api/ideas
 */
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, departmentId, mediaUrls, campaignId } = body as {
    title: string;
    description: string;
    departmentId: string;
    mediaUrls?: string[];
    campaignId?: string;
  };

  if (!title || !description || !departmentId) {
    return NextResponse.json(
      { success: false, message: 'Title, description, and department are required' },
      { status: 400 }
    );
  }

  const idea = await prisma.idea.create({
    data: {
      title,
      description,
      departmentId,
      submittedById: session.userId,
      factoryId: session.factoryId,
      mediaUrls: mediaUrls ?? [],
      campaignId: campaignId ?? null,
    },
    include: {
      department: true,
      submittedBy: { select: { id: true, fullName: true } },
    },
  });

  // Log status change
  await prisma.ideaStatusLog.create({
    data: {
      ideaId: idea.id,
      status: 'SUBMITTED',
      changedBy: session.userId,
      note: 'Idea submitted',
    },
  });

  return NextResponse.json({ success: true, data: idea }, { status: 201 });
}
