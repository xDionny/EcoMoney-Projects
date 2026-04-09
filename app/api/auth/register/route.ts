import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_SECONDS } from "@/lib/auth/constants";
import { getDashboardPath } from "@/lib/auth/redirects";
import { createSession } from "@/lib/auth/session";
import { CURRENCIES, USER_ROLES, USER_STATUS } from "@/lib/domain/constants";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = registerSchema.parse(json);

    const existing = await prisma.user.findUnique({ where: { email: payload.email.toLowerCase() } });
    if (existing) {
      return NextResponse.json({ error: "Ya existe una cuenta con este correo" }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(payload.password, 12);

    const user = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const createdUser = await tx.user.create({
        data: {
          fullName: payload.fullName,
          email: payload.email.toLowerCase(),
          passwordHash,
          role: payload.role,
          status: USER_STATUS.ACTIVE,
          preferredCurrency: CURRENCIES.USD
        }
      });

      await tx.wallet.create({
        data: {
          userId: createdUser.id,
          balances: {
            create: [
              { currency: CURRENCIES.USD, availableAmount: 0, blockedAmount: 0 },
              { currency: CURRENCIES.DOP, availableAmount: 0, blockedAmount: 0 },
              { currency: CURRENCIES.EUR, availableAmount: 0, blockedAmount: 0 }
            ]
          }
        }
      });

      if (payload.role === USER_ROLES.INVESTOR) {
        await tx.investorProfile.create({
          data: {
            userId: createdUser.id,
            riskLevel: "PENDIENTE",
            investingExperience: "PENDIENTE"
          }
        });

        await tx.portfolio.create({
          data: {
            userId: createdUser.id,
            name: "Portafolio Principal",
            baseCurrency: CURRENCIES.USD
          }
        });
      }

      if (payload.role === USER_ROLES.COMPANY_ADMIN) {
        await tx.companyProfile.create({
          data: {
            ownerUserId: createdUser.id,
            legalName: payload.companyName ?? "Empresa en registro",
            sector: null,
            companySize: null,
            description: "Perfil empresarial en construcción"
          }
        });
      }

      return createdUser;
    });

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

    return NextResponse.json({ error: "No se pudo crear la cuenta" }, { status: 500 });
  }
}
