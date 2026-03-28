import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

/**
 * GET /api/analytics
 * Returns comprehensive dashboard analytics for the factory
 */
export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const factoryId = session.factoryId;

  const [
    totalIdeas,
    ideasByStatus,
    departments,
    topContributors,
    activeCampaigns,
    recentIdeas,
  ] = await Promise.all([
    // Total ideas count
    prisma.idea.count({ where: { factoryId } }),

    // Ideas grouped by status
    prisma.idea.groupBy({
      by: ['status'],
      where: { factoryId },
      _count: { id: true },
    }),

    // Ideas by department
    prisma.idea.groupBy({
      by: ['departmentId'],
      where: { factoryId },
      _count: { id: true },
      _sum: { estimatedSavings: true },
    }),

    // Top 10 contributors by idea count
    prisma.idea.groupBy({
      by: ['submittedById'],
      where: { factoryId },
      _count: { id: true },
      _sum: { estimatedSavings: true },
      orderBy: { _count: { id: 'desc' } },
      take: 10,
    }),

    // Active campaigns
    prisma.campaign.findMany({
      where: { factoryId, status: 'ACTIVE' },
      include: { _count: { select: { ideas: true } } },
    }),

    // Recent ideas
    prisma.idea.findMany({
      where: { factoryId },
      include: {
        submittedBy: { select: { fullName: true } },
        department: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
  ]);

  // Map status counts
  const statusCounts: Record<string, number> = {};
  ideasByStatus.forEach((group) => {
    statusCounts[group.status] = group._count.id;
  });

  // Calculate totals
  const approvedIdeas = (statusCounts['APPROVED'] ?? 0) + (statusCounts['IN_IMPLEMENTATION'] ?? 0) + (statusCounts['COMPLETED'] ?? 0);
  const totalSavings = departments.reduce((sum, d) => sum + (d._sum.estimatedSavings ?? 0), 0);

  // Get employee count
  const activeEmployees = await prisma.employee.count({
    where: { factoryId, isActive: true },
  });

  return NextResponse.json({
    success: true,
    data: {
      totalIdeas,
      approvedIdeas,
      implementedIdeas: statusCounts['COMPLETED'] ?? 0,
      estimatedSavings: totalSavings,
      activeEmployees,
      ideasByStatus: statusCounts,
      ideasByDepartment: departments,
      topContributors,
      activeCampaigns,
      recentIdeas,
    },
  });
}
