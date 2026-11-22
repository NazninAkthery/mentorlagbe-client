"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpenCheck } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const result = await authClient.signIn.email({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (result.error) throw new Error(result.error.message ?? "Could not sign in.");
      toast.success("You’re signed in. Welcome back.");
      const next = new URLSearchParams(window.location.search).get("next");
      router.push(next && next.startsWith("/") ? next : "/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <Link className="brand" href="/"><span className="brand-mark"><BookOpenCheck size={19} /></span><span>mentor<span className="brand-accent">lagbe</span></span></Link>
        <h1>Good to see you again.</h1>
        <p>Sign in to pick up where you left off.</p>
        <form className="form-stack" onSubmit={submit}>
          <label className="form-label">Email address<input autoComplete="email" className="field" name="email" placeholder="you@example.com" required type="email" /></label>
          <label className="form-label">Password<input autoComplete="current-password" className="field" name="password" placeholder="Your password" required type="password" /></label>
          <button className="button auth-submit" disabled={busy} type="submit">{busy ? "Signing you in…" : "Sign in"}</button>
        </form>
        <p className="form-foot">New to MentorLagbe? <Link href="/sign-up">Create an account</Link></p>
      </div>
    </section>
  );
}
