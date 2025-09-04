import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function HomePage() {
  const session = await auth();
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <p>Starter with Next.js 15, Drizzle, NextAuth, Tailwind, and TanStack Query.</p>
      <div className="flex gap-3">
        {!session ? (
          <>
            <Link href="/login" className="rounded-md bg-primary px-3 py-2 text-primary-foreground">Login</Link>
            <Link href="/register" className="rounded-md border px-3 py-2">Register</Link>
          </>
        ) : (
          <>
            <Link href="/dashboard" className="rounded-md bg-primary px-3 py-2 text-primary-foreground">Dashboard</Link>
          </>
        )}
      </div>
    </main>
  );
}

