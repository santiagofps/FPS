import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import {
  signSession,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
} from '@/lib/auth/session';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { password?: string };
    const password = body.password ?? '';
    const hash = process.env.TEAM_PASSWORD_HASH;

    if (!hash) {
      return NextResponse.json(
        { data: null, error: 'server not configured' },
        { status: 500 }
      );
    }

    const ok = await bcrypt.compare(password, hash);
    if (!ok) {
      return NextResponse.json(
        { data: null, error: 'invalid password' },
        { status: 401 }
      );
    }

    const token = await signSession();
    const res = NextResponse.json({ data: { ok: true }, error: null });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_TTL_SECONDS,
    });
    return res;
  } catch (err) {
    console.error('[auth/login]', err);
    return NextResponse.json(
      { data: null, error: 'bad request' },
      { status: 400 }
    );
  }
}
