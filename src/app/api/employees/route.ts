import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('pageSize') ?? '20', 10);
  const search = searchParams.get('search');
  const departmentId = searchParams.get('departmentId');

  const where: Record<string, unknown> = { factoryId: session.factoryId };
  if (departmentId) where.departmentId = departmentId;
  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: 'insensitive' } },
      { employeeCode: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [items, total] = await Promise.all([
    prisma.employee.findMany({
      where: where as Parameters<typeof prisma.employee.findMany>[0]['where'],
      include: {
        department: true,
        _count: { select: { ideas: true } },
      },
      orderBy: { fullName: 'asc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.employee.count({ where: where as Parameters<typeof prisma.employee.count>[0]['where'] }),
  ]);

  return NextResponse.json({
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || !['FACTORY_ADMIN', 'SUPER_ADMIN'].includes(session.role)) {
    return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  const { fullName, phone, departmentId, jobTitle, employeeCode, role } = body as {
    fullName: string;
    phone: string;
    departmentId: string;
    jobTitle: string;
    employeeCode: string;
    role?: string;
  };

  if (!fullName || !phone || !departmentId || !jobTitle || !employeeCode) {
    return NextResponse.json(
      { success: false, message: 'All fields are required' },
      { status: 400 }
    );
  }

  const employee = await prisma.employee.create({
    data: {
      fullName,
      phone,
      departmentId,
      jobTitle,
      employeeCode,
      role: (role as 'EMPLOYEE' | 'MANAGER' | 'FACTORY_ADMIN') ?? 'EMPLOYEE',
      factoryId: session.factoryId,
    },
    include: { department: true },
  });

  return NextResponse.json({ success: true, data: employee }, { status: 201 });
}
