import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const campaigns = await prisma.campaign.findMany({
    where: { factoryId: session.factoryId },
    include: {
      createdBy: { select: { fullName: true } },
      _count: { select: { ideas: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({
    items: campaigns,
    total: campaigns.length,
    page: 1,
    pageSize: campaigns.length,
    totalPages: 1,
  });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || !['FACTORY_ADMIN', 'MANAGER'].includes(session.role)) {
    return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  const { title, description, startDate, endDate, targetIdeas, tags } = body as {
    title: string;
    description: string;
    startDate: string;
    endDate: string;
    targetIdeas: number;
    tags: string[];
  };

  const campaign = await prisma.campaign.create({
    data: {
      title,
      description,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      targetIdeas,
      tags: tags ?? [],
      factoryId: session.factoryId,
      createdById: session.userId,
      status: 'ACTIVE',
    },
  });

  return NextResponse.json({ success: true, data: campaign }, { status: 201 });
}
