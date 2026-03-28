import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

/**
 * GET /api/innovation-map
 * Returns factory floor areas with heatmap data
 */
export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const areas = await prisma.innovationMapArea.findMany({
    where: { factoryId: session.factoryId },
    orderBy: { heatLevel: 'desc' },
  });

  // Also get ideas grouped by department for overlay
  const ideasByDept = await prisma.idea.groupBy({
    by: ['departmentId'],
    where: { factoryId: session.factoryId },
    _count: { id: true },
    _sum: { estimatedSavings: true },
  });

  // Get department names
  const departments = await prisma.department.findMany({
    where: { factoryId: session.factoryId },
    select: { id: true, name: true, color: true },
  });

  const departmentMap = Object.fromEntries(departments.map((d) => [d.id, d]));

  const departmentStats = ideasByDept.map((group) => ({
    department: departmentMap[group.departmentId] ?? { name: 'Unknown', color: '#999' },
    ideaCount: group._count.id,
    totalSavings: group._sum.estimatedSavings ?? 0,
  }));

  return NextResponse.json({
    success: true,
    data: {
      areas,
      departmentStats,
      summary: {
        totalAreas: areas.length,
        totalIdeas: departmentStats.reduce((sum, d) => sum + d.ideaCount, 0),
        totalSavings: departmentStats.reduce((sum, d) => sum + d.totalSavings, 0),
        hottestArea: areas[0]?.name ?? 'N/A',
      },
    },
  });
}
