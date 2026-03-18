"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    setLoading(false);
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json?.error ?? "Login failed");
      return;
    }
    window.location.href = "/app";
  }

  async function onGoogle() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/google/url");
    setLoading(false);
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json?.error ?? "Google sign-in unavailable");
      return;
    }
    const json = (await res.json()) as { url: string };
    window.location.href = json.url;
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-zinc-50 via-white to-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.25]" />

      <div className="mx-auto flex min-h-screen max-w-5xl items-center px-6">
        <div className="grid w-full gap-10 lg:grid-cols-2">
          <MotionDiv
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="rounded-3xl border bg-zinc-900 p-10 text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs">
                <ShieldCheck className="h-4 w-4" /> Secure cookie-based auth
              </div>
              <div className="mt-6 text-3xl font-semibold tracking-tight">
                Welcome back to ProAgency.
              </div>
              <div className="mt-3 text-sm text-zinc-200">
                Sign in to manage leads, deals, billing, and automation in one workspace.
              </div>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5">
                <div className="text-xs font-semibold text-zinc-200">Tip</div>
                <div className="mt-2 text-sm text-zinc-100">
                  After login, go to <span className="font-semibold">Leads</span> and add a lead to see activity + automation triggers.
                </div>
              </div>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex items-center"
          >
            <Card className="w-full shadow-sm">
              <CardHeader>
                <div className="text-lg font-semibold">Sign in</div>
                <div className="mt-1 text-sm text-zinc-600">
                  Access your ProAgency workspace.
                </div>
              </CardHeader>
              <CardContent>
                <form className="space-y-3" onSubmit={onSubmit}>
                  <div>
                    <label className="text-xs font-medium text-zinc-700">Email</label>
                    <input
                      className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900/10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@agency.com"
                      autoComplete="email"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-700">Password</label>
                    <input
                      className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900/10"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      type="password"
                      autoComplete="current-password"
                    />
                  </div>

                  {error ? (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {error}
                    </div>
                  ) : null}

                  <Button className="w-full" disabled={loading} type="submit">
                    {loading ? "Signing in..." : "Sign in"} <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>

                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-zinc-200" />
                  <div className="text-xs text-zinc-500">or</div>
                  <div className="h-px flex-1 bg-zinc-200" />
                </div>

                <Button className="w-full" variant="secondary" disabled={loading} onClick={onGoogle}>
                  Continue with Google
                </Button>

                <div className="mt-6 text-center text-xs text-zinc-500">
                  <a className="hover:text-zinc-700" href="/">
                    ← Back to landing
                  </a>
                </div>
              </CardContent>
            </Card>
          </MotionDiv>
        </div>
      </div>
    </div>
  );
}

