"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function signInWithGoogle() {
    setMessage("");
    try {
      const supabase = createClient();
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/dashboard` }
      });
    } catch {
      setMessage("Add Supabase environment variables to enable Google login.");
    }
  }

  async function signInWithEmail() {
    setLoading(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        const signup = await supabase.auth.signUp({ email, password });
        if (signup.error) throw signup.error;
        setMessage("Account created. Check your email if confirmation is enabled.");
      } else {
        window.location.href = "/dashboard";
      }
    } catch {
      setMessage("Add Supabase environment variables to enable email authentication.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <main className="grid min-h-[calc(100vh-4rem)] place-items-center px-4 py-10">
        <Card className="w-full max-w-md overflow-hidden">
          <div className="bg-slate-950 p-6 text-white">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-slate-950">
              <Sparkles className="h-5 w-5" />
            </div>
            <h1 className="mt-5 text-3xl font-black">Welcome to TripNova</h1>
            <p className="mt-2 text-sm leading-6 text-white/60">Sign in to save itineraries, restaurant decisions, and group wallets.</p>
          </div>
          <CardContent className="space-y-4 p-6">
            <Button className="w-full" onClick={signInWithGoogle}>
              <Sparkles className="h-4 w-4" />
              Continue with Google
            </Button>
            <div className="grid gap-3">
              <Input type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
              <Input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} />
              <Button variant="secondary" className="w-full" onClick={signInWithEmail} disabled={loading}>
                <Mail className="h-4 w-4" />
                Continue with email
              </Button>
            </div>
            {message ? <p className="rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800">{message}</p> : null}
            <p className="text-center text-sm text-slate-500">
              Demo mode works without auth. <Link href="/dashboard" className="font-bold text-blue-600">Open dashboard</Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
