import { getCurrentUser } from "@/lib/user";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/dashboard");

  return (
    <main className="space-y-6">
      <h1 className="text-xl font-semibold">Admin</h1>
      <p>Only admins can see this page.</p>
    </main>
  );
}

