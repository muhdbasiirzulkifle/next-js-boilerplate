import { NextResponse } from "next/server";
import { z } from "zod";
import crypto from "node:crypto";
import { db } from "@/lib/db";
import { users, passwordResetTokens } from "@/db/schema";
import { eq } from "drizzle-orm";
import { sendResetEmail } from "@/lib/email";

const Schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: "Invalid payload" }, { status: 400 });

  const email = parsed.data.email.toLowerCase();
  const [user] = await db.select().from(users).where(eq(users.email, email));

  // Respond with 200 regardless to avoid user enumeration
  if (!user) return NextResponse.json({ ok: true });

  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
  await db.insert(passwordResetTokens).values({ userId: user.id, token, expiresAt });

  const url = new URL("/reset-password", process.env.NEXTAUTH_URL ?? "http://localhost:3000");
  url.searchParams.set("token", token);
  await sendResetEmail(user.email, url.toString());
  return NextResponse.json({ ok: true });
}

