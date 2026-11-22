"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpenCheck } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiUrl } from "@/lib/api-client";

export default function SignUpPage() {
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const { refetch } = authClient.useSession();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const role = String(form.get("role"));
    setBusy(true);
    try {
      const result = await authClient.signUp.email({
        name: String(form.get("name")),
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (result.error) throw new Error(result.error.message ?? "Could not create your account.");

      const saveRole = () => fetch(`${apiUrl}/api/account/role`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      let roleResponse = await saveRole();
      if (!roleResponse.ok) roleResponse = await saveRole();
      const roleResult = (await roleResponse.json()) as { message?: string };
      if (!roleResponse.ok) throw new Error(roleResult.message ?? "Your account was created, but the selected role could not be saved.");
      await refetch({ query: { disableCookieCache: true } });
      toast.success("Welcome to MentorLagbe. Your account is ready.");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create your account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <Link className="brand" href="/"><span className="brand-mark"><BookOpenCheck size={19} /></span><span>mentor<span className="brand-accent">lagbe</span></span></Link>
        <h1>Start your learning story.</h1>
        <p>Join as a student or tutor. You can update your profile any time.</p>
        <form className="form-stack" onSubmit={submit}>
          <label className="form-label">Full name<input autoComplete="name" className="field" maxLength={100} name="name" placeholder="Your name" required /></label>
          <label className="form-label">Email address<input autoComplete="email" className="field" name="email" placeholder="you@example.com" required type="email" /></label>
          <label className="form-label">Password<input autoComplete="new-password" className="field" minLength={8} name="password" placeholder="At least 8 characters" required type="password" /></label>
          <label className="form-label">I’m here as a
            <select className="select-field" defaultValue="student" name="role"><option value="student">Student</option><option value="tutor">Tutor</option></select>
          </label>
          <button className="button auth-submit" disabled={busy} type="submit">{busy ? "Creating your account…" : "Create account"}</button>
        </form>
        <p className="form-foot">Already have an account? <Link href="/sign-in">Sign in</Link></p>
      </div>
    </section>
  );
}
