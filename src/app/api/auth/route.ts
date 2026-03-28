import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createToken, setSessionCookie } from '@/lib/auth';
import type { UserRole } from '@prisma/client';

/**
 * POST /api/auth
 * body: { action: 'send-code' | 'verify', phone, code? }
 */
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action, phone, code } = body as {
    action: 'send-code' | 'verify';
    phone: string;
    code?: string;
  };

  // ─── Send Code ─────────────────────────────────────────
  if (action === 'send-code') {
    if (!phone) {
      return NextResponse.json({ success: false, message: 'Phone required' }, { status: 400 });
    }

    // Check employee exists
    const employee = await prisma.employee.findFirst({ where: { phone } });
    if (!employee) {
      return NextResponse.json({ success: false, message: 'Phone not registered' }, { status: 404 });
    }

    // Generate 6-digit code (in production, send via Twilio/SMS)
    const verificationCode = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await prisma.verificationCode.create({
      data: { phone, code: verificationCode, expiresAt },
    });

    // In production: send SMS. For dev, return code in response.
    return NextResponse.json({
      success: true,
      data: { sent: true },
      ...(process.env.NODE_ENV !== 'production' ? { devCode: verificationCode } : {}),
    });
  }

  // ─── Verify Code ───────────────────────────────────────
  if (action === 'verify') {
    if (!phone || !code) {
      return NextResponse.json(
        { success: false, message: 'Phone and code required' },
        { status: 400 }
      );
    }

    const verification = await prisma.verificationCode.findFirst({
      where: {
        phone,
        code,
        used: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!verification) {
      return NextResponse.json({ success: false, message: 'Invalid or expired code' }, { status: 401 });
    }

    // Mark code as used
    await prisma.verificationCode.update({
      where: { id: verification.id },
      data: { used: true },
    });

    // Find employee & factory
    const employee = await prisma.employee.findFirst({
      where: { phone },
      include: { factory: true, department: true },
    });

    if (!employee) {
      return NextResponse.json({ success: false, message: 'Employee not found' }, { status: 404 });
    }

    // Update last login
    await prisma.employee.update({
      where: { id: employee.id },
      data: { lastLoginAt: new Date() },
    });

    // Create JWT
    const token = await createToken({
      userId: employee.id,
      factoryId: employee.factoryId,
      role: employee.role as unknown as import('@/types').UserRole,
    });

    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      data: { token, user: employee },
    });
  }

  return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 });
}
