import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

const TIER_PRICES: Record<string, number> = {
  BASIC: 300,
  ADVANCED: 500,
  PREMIUM: 700,
};

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const subscription = await prisma.subscription.findUnique({
    where: { factoryId: session.factoryId },
  });

  return NextResponse.json({ success: true, data: subscription });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== 'FACTORY_ADMIN') {
    return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  const { action, tier } = body as { action: 'upgrade' | 'cancel' | 'renew'; tier?: string };

  if (action === 'upgrade' && tier) {
    const price = TIER_PRICES[tier];
    if (!price) {
      return NextResponse.json({ success: false, message: 'Invalid tier' }, { status: 400 });
    }

    const subscription = await prisma.subscription.upsert({
      where: { factoryId: session.factoryId },
      create: {
        factoryId: session.factoryId,
        tier: tier as 'BASIC' | 'ADVANCED' | 'PREMIUM',
        status: 'ACTIVE',
        monthlyPrice: price,
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      update: {
        tier: tier as 'BASIC' | 'ADVANCED' | 'PREMIUM',
        status: 'ACTIVE',
        monthlyPrice: price,
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    return NextResponse.json({ success: true, data: subscription });
  }

  if (action === 'cancel') {
    const subscription = await prisma.subscription.update({
      where: { factoryId: session.factoryId },
      data: { status: 'CANCELLED', autoRenew: false },
    });

    return NextResponse.json({ success: true, data: subscription });
  }

  return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 });
}
