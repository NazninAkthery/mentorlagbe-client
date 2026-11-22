"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api-client";

export function ApplicationForm({ tuitionId }: { tuitionId: string }) {
  const { data: session, isPending } = authClient.useSession();
  const [submitting, setSubmitting] = useState(false);
  const role = (session?.user as (NonNullable<typeof session>["user"] & { role?: string }) | undefined)?.role;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSubmitting(true);
    try {
      await apiRequest("/api/applications", {
        method: "POST",
        body: JSON.stringify({
          tuitionId,
          studentPhone: form.get("phone"),
          preferredSchedule: form.get("schedule"),
          studentNote: form.get("note"),
        }),
      });
      toast.success("Your application has been sent.");
      formElement.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not send your application.");
    } finally {
      setSubmitting(false);
    }
  }

  if (isPending) return <p className="detail-side-note">Checking your account…</p>;
  if (!session) return <Link className="button" href="/sign-in">Sign in to apply</Link>;
  if (role !== "student") return <p className="detail-side-note">Applications are open to student accounts only. Sign up as a student to apply for this tuition.</p>;

  return (
    <form className="form-stack" onSubmit={submit}>
      <label className="form-label">Phone number<input className="field" name="phone" placeholder="+880 1XXX-XXXXXX" required /></label>
      <label className="form-label">Preferred schedule<input className="field" name="schedule" placeholder="e.g. Sun, Tue, Thu after 5pm" required /></label>
      <label className="form-label">A note for the tutor<textarea className="textarea-field" name="note" maxLength={1000} placeholder="What would you like help with?" /></label>
      <button className="button" disabled={submitting} type="submit">{submitting ? "Sending…" : "Send application"}</button>
    </form>
  );
}
