import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

/**
 * GET /api/search?q=<query>&limit=10
 * Searches across ideas, employees, campaigns, and help articles
 */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const query = searchParams.get('q')?.trim();
  const limit = Math.min(parseInt(searchParams.get('limit') ?? '10', 10), 20);

  if (!query || query.length < 2) {
    return NextResponse.json({ success: true, data: { ideas: [], employees: [], campaigns: [], articles: [] } });
  }

  const factoryId = session.factoryId;
  const containsQuery = { contains: query, mode: 'insensitive' as const };

  const [ideas, employees, campaigns, articles] = await Promise.all([
    prisma.idea.findMany({
      where: {
        factoryId,
        OR: [
          { title: containsQuery },
          { description: containsQuery },
        ],
      },
      select: {
        id: true,
        title: true,
        status: true,
        department: { select: { name: true } },
      },
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),

    prisma.employee.findMany({
      where: {
        factoryId,
        OR: [
          { fullName: containsQuery },
          { employeeCode: containsQuery },
          { jobTitle: containsQuery },
        ],
      },
      select: {
        id: true,
        fullName: true,
        jobTitle: true,
        department: { select: { name: true } },
      },
      take: limit,
    }),

    prisma.campaign.findMany({
      where: {
        factoryId,
        OR: [
          { title: containsQuery },
          { description: containsQuery },
        ],
      },
      select: {
        id: true,
        title: true,
        status: true,
      },
      take: limit,
    }),

    prisma.helpArticle.findMany({
      where: {
        OR: [
          { factoryId },
          { factoryId: null },
        ],
        AND: {
          OR: [
            { title: containsQuery },
            { content: containsQuery },
          ],
        },
      },
      select: {
        id: true,
        title: true,
        category: true,
      },
      take: limit,
    }),
  ]);

  return NextResponse.json({
    success: true,
    data: { ideas, employees, campaigns, articles },
    totalResults: ideas.length + employees.length + campaigns.length + articles.length,
  });
}
