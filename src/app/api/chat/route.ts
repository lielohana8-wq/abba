import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

/**
 * GET /api/chat?limit=50&before=<cursor>
 * Returns chat messages for the factory
 */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const limit = Math.min(parseInt(searchParams.get('limit') ?? '50', 10), 100);
  const before = searchParams.get('before');

  const where: Record<string, unknown> = {
    factoryId: session.factoryId,
  };

  if (before) {
    where.createdAt = { lt: new Date(before) };
  }

  const messages = await prisma.chatMessage.findMany({
    where: where as Parameters<typeof prisma.chatMessage.findMany>[0]['where'],
    include: {
      sender: {
        select: { id: true, fullName: true, avatarUrl: true, department: { select: { name: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });

  // Return in chronological order
  return NextResponse.json({
    success: true,
    data: messages.reverse(),
    hasMore: messages.length === limit,
  });
}

/**
 * POST /api/chat
 * body: { content, type: 'TEXT' | 'IMAGE' | 'IDEA_SUBMISSION' | 'PROBLEM_REPORT', mediaUrl? }
 */
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { content, type = 'TEXT', mediaUrl } = body as {
    content: string;
    type?: 'TEXT' | 'IMAGE' | 'IDEA_SUBMISSION' | 'PROBLEM_REPORT';
    mediaUrl?: string;
  };

  if (!content?.trim()) {
    return NextResponse.json({ success: false, message: 'Content is required' }, { status: 400 });
  }

  // Create chat message
  const message = await prisma.chatMessage.create({
    data: {
      content: content.trim(),
      type,
      mediaUrl: mediaUrl ?? null,
      senderId: session.userId,
      factoryId: session.factoryId,
    },
    include: {
      sender: {
        select: { id: true, fullName: true, avatarUrl: true, department: { select: { name: true } } },
      },
    },
  });

  // Auto-convert IDEA_SUBMISSION to an actual idea record
  let convertedIdeaId: string | null = null;

  if (type === 'IDEA_SUBMISSION') {
    const employee = await prisma.employee.findUnique({
      where: { id: session.userId },
      select: { departmentId: true },
    });

    if (employee) {
      const idea = await prisma.idea.create({
        data: {
          title: content.trim().slice(0, 200),
          description: content.trim(),
          departmentId: employee.departmentId,
          submittedById: session.userId,
          factoryId: session.factoryId,
          mediaUrls: mediaUrl ? [mediaUrl] : [],
        },
      });

      convertedIdeaId = idea.id;

      // Log status
      await prisma.ideaStatusLog.create({
        data: {
          ideaId: idea.id,
          status: 'SUBMITTED',
          changedBy: session.userId,
          note: 'Auto-created from Idea Chat',
        },
      });

      // Update the chat message with the converted idea ID
      await prisma.chatMessage.update({
        where: { id: message.id },
        data: { convertedIdeaId: idea.id },
      });
    }
  }

  return NextResponse.json({
    success: true,
    data: { ...message, convertedIdeaId },
  }, { status: 201 });
}
