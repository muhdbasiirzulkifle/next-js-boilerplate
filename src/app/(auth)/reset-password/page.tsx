"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ResetPasswordPage() {
  const sp = useSearchParams();
  const token = sp.get("token");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const requestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth/request-password-reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    setLoading(false);
    setMessage(res.ok ? "Check console/email for reset link." : "Unable to request reset.");
  };

  const doReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password })
    });
    setLoading(false);
    setMessage(res.ok ? "Password updated. You can login now." : "Invalid or expired token.");
  };

  return (
    <main className="space-y-6">
      <h1 className="text-xl font-semibold">Reset Password</h1>
      {!token ? (
        <form onSubmit={requestReset} className="space-y-4 max-w-sm">
          <input className="w-full rounded-md border px-3 py-2" placeholder="Your email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <button disabled={loading} className="rounded-md bg-primary px-3 py-2 text-primary-foreground disabled:opacity-50">{loading ? "Sending..." : "Send reset link"}</button>
        </form>
      ) : (
        <form onSubmit={doReset} className="space-y-4 max-w-sm">
          <input className="w-full rounded-md border px-3 py-2" placeholder="New password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button disabled={loading} className="rounded-md bg-primary px-3 py-2 text-primary-foreground disabled:opacity-50">{loading ? "Updating..." : "Update password"}</button>
        </form>
      )}
      {message && <p className="text-sm">{message}</p>}
    </main>
  );
}

