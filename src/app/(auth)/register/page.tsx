"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, password })
    });
    setLoading(false);
    if (res.ok) router.replace("/login");
    else setError((await res.json()).message ?? "Failed to register");
  };

  return (
    <main className="space-y-6">
      <h1 className="text-xl font-semibold">Create account</h1>
      <form onSubmit={onSubmit} className="space-y-4 max-w-sm">
        <input className="w-full rounded-md border px-3 py-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input className="w-full rounded-md border px-3 py-2" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input className="w-full rounded-md border px-3 py-2" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="rounded-md bg-primary px-3 py-2 text-primary-foreground disabled:opacity-50">{loading ? "Creating..." : "Create"}</button>
      </form>
    </main>
  );
}

