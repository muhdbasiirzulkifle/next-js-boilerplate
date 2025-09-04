import { auth } from "@/lib/auth";
import { SignOutButton } from "@/components/SignOutButton";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <main className="space-y-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p>Welcome, {session.user?.name ?? session.user?.email}</p>
      <div className="flex gap-3">
        <Link href="/admin" className="rounded-md border px-3 py-2">Admin</Link>
        <SignOutButton />
      </div>
    </main>
  );
}

