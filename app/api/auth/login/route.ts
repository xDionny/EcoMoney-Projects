import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_SECONDS } from "@/lib/auth/constants";
import { getDashboardPath } from "@/lib/auth/redirects";
import { createSession } from "@/lib/auth/session";
import { USER_STATUS } from "@/lib/domain/constants";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = loginSchema.parse(json);

    const user = await prisma.user.findUnique({ where: { email: payload.email.toLowerCase() } });

    if (!user) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
    }

    const validPassword = await bcrypt.compare(payload.password, user.passwordHash);

    if (!validPassword) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
    }

    if (user.status !== USER_STATUS.ACTIVE) {
      return NextResponse.json({ error: "Tu cuenta no está activa" }, { status: 403 });
    }

    const { token, expiresAt } = await createSession(user.id);

    const response = NextResponse.json({
      ok: true,
      redirectTo: getDashboardPath(user.role)
    });

    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
      expires: expiresAt
    });

    return response;
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
    }

    return NextResponse.json({ error: "No se pudo iniciar sesión" }, { status: 500 });
  }
}
