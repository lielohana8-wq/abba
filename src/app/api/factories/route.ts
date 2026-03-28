import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const factory = await prisma.factory.findUnique({
    where: { id: session.factoryId },
    include: {
      departments: true,
      subscription: true,
      _count: { select: { employees: true, ideas: true } },
    },
  });

  return NextResponse.json({ success: true, data: factory });
}

export async function PATCH(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== 'FACTORY_ADMIN') {
    return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  const { name, address, logoUrl } = body as {
    name?: string;
    address?: string;
    logoUrl?: string;
  };

  const factory = await prisma.factory.update({
    where: { id: session.factoryId },
    data: {
      ...(name && { name }),
      ...(address !== undefined && { address }),
      ...(logoUrl !== undefined && { logoUrl }),
    },
    include: { departments: true },
  });

  return NextResponse.json({ success: true, data: factory });
}
