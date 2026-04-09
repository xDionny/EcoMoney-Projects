import { createHash, randomBytes } from "node:crypto";

import { cookies } from "next/headers";

import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_SECONDS } from "@/lib/auth/constants";
import { type UserRole } from "@/lib/domain/constants";

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);

  await prisma.session.create({
    data: {
      tokenHash,
      userId,
      expiresAt
    }
  });

  return { token, expiresAt };
}

export async function deleteSession(token: string) {
  await prisma.session.deleteMany({
    where: { tokenHash: hashToken(token) }
  });
}

export async function deleteExpiredSessions() {
  await prisma.session.deleteMany({
    where: { expiresAt: { lt: new Date() } }
  });
}

export async function getCurrentSession() {
  const token = cookies().get(SESSION_COOKIE_NAME)?.value;

  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true }
  });

  if (!session) return null;

  if (session.expiresAt < new Date()) {
    await prisma.session.delete({ where: { id: session.id } });
    return null;
  }

  return {
    sessionId: session.id,
    user: {
      id: session.user.id,
      email: session.user.email,
      fullName: session.user.fullName,
      role: session.user.role,
      preferredCurrency: session.user.preferredCurrency,
      residencyCountryCode: session.user.residencyCountryCode
    }
  };
}

export async function requireCurrentUser(options?: { role?: UserRole }) {
  const current = await getCurrentSession();

  if (!current) return null;
  if (options?.role && current.user.role !== options.role) return null;

  return current.user;
}
