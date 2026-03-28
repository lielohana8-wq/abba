import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const {
    ideaId,
    timeSavedHours = 0,
    materialSavings = 0,
    energySavings = 0,
    laborCostPerHour = 25,
    materialCostUnit = 1,
    energyCostUnit = 0.12,
  } = body as {
    ideaId?: string;
    timeSavedHours: number;
    materialSavings: number;
    energySavings: number;
    laborCostPerHour?: number;
    materialCostUnit?: number;
    energyCostUnit?: number;
  };

  const laborYearly = timeSavedHours * laborCostPerHour * 52;
  const materialYearly = materialSavings * materialCostUnit * 12;
  const energyYearly = energySavings * energyCostUnit * 365;
  const estimatedYearlySavings = laborYearly + materialYearly + energyYearly;

  const result = {
    timeSavedHours,
    materialSavings,
    energySavings,
    laborCostPerHour,
    materialCostUnit,
    energyCostUnit,
    breakdown: {
      laborYearly,
      materialYearly,
      energyYearly,
    },
    estimatedYearlySavings,
    estimatedMonthlySavings: estimatedYearlySavings / 12,
    currency: 'USD',
  };

  // Optionally persist to an idea
  if (ideaId) {
    await prisma.rOICalculation.upsert({
      where: { ideaId },
      create: {
        ideaId,
        timeSavedHours,
        materialSavings,
        energySavings,
        laborCostPerHour,
        materialCostUnit,
        energyCostUnit,
        estimatedYearlySavings,
      },
      update: {
        timeSavedHours,
        materialSavings,
        energySavings,
        laborCostPerHour,
        materialCostUnit,
        energyCostUnit,
        estimatedYearlySavings,
      },
    });

    await prisma.idea.update({
      where: { id: ideaId },
      data: { estimatedSavings: estimatedYearlySavings },
    });
  }

  return NextResponse.json({ success: true, data: result });
}
