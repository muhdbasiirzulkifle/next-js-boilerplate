#!/usr/bin/env tsx
import "dotenv/config";
import { db } from "@/lib/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { hashPassword } from "@/lib/hash";

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL || "admin@example.com";
  const password = process.env.SEED_ADMIN_PASSWORD || "admin123";
  const name = "Admin";

  const [existing] = await db.select().from(users).where(eq(users.email, email));
  if (existing) {
    console.log(`Admin already exists: ${email}`);
    return;
  }

  const passwordHash = await hashPassword(password);
  await db.insert(users).values({ email, name, passwordHash, role: "ADMIN" });
  console.log(`Created admin user: ${email}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

