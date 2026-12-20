import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthenticated,
  verifyPassword,
} from "@/lib/auth";

const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 5 * 60 * 1000;

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const now = Date.now();
    const record = loginAttempts.get(ip);

    if (record && record.resetAt > now && record.count >= MAX_ATTEMPTS) {
      const waitSec = Math.ceil((record.resetAt - now) / 1000);
      return NextResponse.json(
        {
          error: `Quá nhiều lần thử sai. Vui lòng thử lại sau ${waitSec} giây.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const password = String(body?.password ?? "");

    if (!verifyPassword(password)) {
      const current =
        record && record.resetAt > now
          ? record
          : { count: 0, resetAt: now + WINDOW_MS };
      current.count += 1;
      loginAttempts.set(ip, current);

      return NextResponse.json(
        { error: "Mật khẩu quản trị không chính xác." },
        { status: 401 }
      );
    }

    loginAttempts.delete(ip);
    const token = createSessionToken();

    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Lỗi xác thực." }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
