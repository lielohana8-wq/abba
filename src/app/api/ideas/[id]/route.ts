import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/ideas/[id]
 */
export async function GET(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  const idea = await prisma.idea.findFirst({
    where: { id, factoryId: session.factoryId },
    include: {
      department: true,
      submittedBy: { select: { id: true, fullName: true, avatarUrl: true, jobTitle: true } },
      reviewedBy: { select: { id: true, fullName: true } },
      campaign: { select: { id: true, title: true } },
      roi: true,
      statusHistory: {
        orderBy: { createdAt: 'desc' },
        take: 20,
      },
    },
  });

  if (!idea) {
    return NextResponse.json({ success: false, message: 'Idea not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: idea });
}

/**
 * PATCH /api/ideas/[id]
 * body: { status?, title?, description?, implementationNotes?, estimatedSavings?, actualSavings? }
 */
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();

  const {
    status,
    title,
    description,
    implementationNotes,
    estimatedSavings,
    actualSavings,
    note,
  } = body as {
    status?: string;
    title?: string;
    description?: string;
    implementationNotes?: string;
    estimatedSavings?: number;
    actualSavings?: number;
    note?: string;
  };

  // Verify idea belongs to this factory
  const existing = await prisma.idea.findFirst({
    where: { id, factoryId: session.factoryId },
  });

  if (!existing) {
    return NextResponse.json({ success: false, message: 'Idea not found' }, { status: 404 });
  }

  // Build update data
  const updateData: Record<string, unknown> = {};
  if (title) updateData.title = title;
  if (description) updateData.description = description;
  if (implementationNotes !== undefined) updateData.implementationNotes = implementationNotes;
  if (estimatedSavings !== undefined) updateData.estimatedSavings = estimatedSavings;
  if (actualSavings !== undefined) updateData.actualSavings = actualSavings;

  // Status change logic
  if (status && status !== existing.status) {
    updateData.status = status;

    // Set review info
    if (['APPROVED', 'REJECTED', 'UNDER_REVIEW'].includes(status)) {
      updateData.reviewedById = session.userId;
      updateData.reviewedAt = new Date();
    }

    // Set completion date
    if (status === 'COMPLETED') {
      updateData.completedAt = new Date();
    }

    // Log status change
    await prisma.ideaStatusLog.create({
      data: {
        ideaId: id,
        status: status as 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'IN_IMPLEMENTATION' | 'COMPLETED',
        changedBy: session.userId,
        note: note ?? `Status changed to ${status}`,
      },
    });
  }

  const idea = await prisma.idea.update({
    where: { id },
    data: updateData as Parameters<typeof prisma.idea.update>[0]['data'],
    include: {
      department: true,
      submittedBy: { select: { id: true, fullName: true } },
      reviewedBy: { select: { id: true, fullName: true } },
      roi: true,
    },
  });

  return NextResponse.json({ success: true, data: idea });
}

/**
 * DELETE /api/ideas/[id]
 */
export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session || !['FACTORY_ADMIN', 'MANAGER'].includes(session.role)) {
    return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;

  await prisma.idea.delete({
    where: { id },
  });

  return NextResponse.json({ success: true, data: null });
}
