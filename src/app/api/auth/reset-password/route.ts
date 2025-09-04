import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { passwordResetTokens, users } from "@/db/schema";
import { and, eq, gt } from "drizzle-orm";
import { hashPassword } from "@/lib/hash";

const Schema = z.object({ token: z.string().min(1), password: z.string().min(6) });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: "Invalid payload" }, { status: 400 });

  const now = new Date();
  const [t] = await db.select().from(passwordResetTokens)
    .where(and(eq(passwordResetTokens.token, parsed.data.token), eq(passwordResetTokens.used, false), gt(passwordResetTokens.expiresAt, now)));
  if (!t) return NextResponse.json({ message: "Invalid or expired token" }, { status: 400 });

  const passwordHash = await hashPassword(parsed.data.password);
  await db.update(users).set({ passwordHash }).where(eq(users.id, t.userId));
  await db.update(passwordResetTokens).set({ used: true }).where(eq(passwordResetTokens.id, t.id));
  return NextResponse.json({ ok: true });
}

