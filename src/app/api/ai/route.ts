import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

/**
 * POST /api/ai
 * body: { action: 'generate' | 'duplicate-check', ... }
 *
 * This is a placeholder that returns structured mock data.
 * In production, integrate with OpenAI / Anthropic / custom ML model.
 */
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { action } = body as { action: string };

  // ─── AI Idea Generator ─────────────────────────────────
  if (action === 'generate') {
    const { problem, department } = body as { problem: string; department: string };

    if (!problem) {
      return NextResponse.json(
        { success: false, message: 'Problem description is required' },
        { status: 400 }
      );
    }

    // Mock AI suggestions (replace with real LLM call in production)
    const suggestions = [
      {
        id: `ai-${Date.now()}-1`,
        title: `Automated monitoring for ${department || 'production'} line`,
        description: `Install IoT sensors to detect anomalies early. Based on your description: "${problem.slice(0, 80)}..."`,
        category: 'improvement' as const,
        confidence: 0.87,
        estimatedImpact: 'high' as const,
      },
      {
        id: `ai-${Date.now()}-2`,
        title: 'Process standardization and documentation',
        description: 'Create standardized operating procedures to reduce variation and human error in the identified process.',
        category: 'optimization' as const,
        confidence: 0.74,
        estimatedImpact: 'medium' as const,
      },
      {
        id: `ai-${Date.now()}-3`,
        title: 'Predictive maintenance scheduling',
        description: 'Implement data-driven maintenance windows to prevent the recurring issues described.',
        category: 'efficiency' as const,
        confidence: 0.69,
        estimatedImpact: 'high' as const,
      },
    ];

    return NextResponse.json({ success: true, data: { suggestions } });
  }

  // ─── Duplicate Detection ───────────────────────────────
  if (action === 'duplicate-check') {
    const { title, description } = body as { title: string; description: string };

    if (!title) {
      return NextResponse.json(
        { success: false, message: 'Title is required for duplicate check' },
        { status: 400 }
      );
    }

    // Search for similar ideas using basic text matching
    // In production, use vector embeddings / semantic search
    const existingIdeas = await prisma.idea.findMany({
      where: {
        factoryId: session.factoryId,
        OR: [
          { title: { contains: title.split(' ')[0], mode: 'insensitive' } },
          { description: { contains: title.split(' ')[0], mode: 'insensitive' } },
        ],
      },
      select: { id: true, title: true, description: true, status: true },
      take: 5,
    });

    const similarIdeas = existingIdeas.map((idea) => ({
      idea,
      similarity: Math.random() * 0.4 + 0.3, // Mock similarity score
    }));

    const highSimilarity = similarIdeas.filter((s) => s.similarity > 0.6);

    return NextResponse.json({
      success: true,
      data: {
        isDuplicate: highSimilarity.length > 0,
        confidence: highSimilarity.length > 0 ? highSimilarity[0].similarity : 0,
        similarIdeas,
        suggestion: highSimilarity.length > 0 ? 'merge' : 'unique',
      },
    });
  }

  return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 });
}
