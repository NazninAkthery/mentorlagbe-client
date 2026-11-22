"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api-client";

export function SubscribeButton({ role }: { role: "student" | "tutor" }) {
  const { data: session } = authClient.useSession();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function subscribe() {
    if (!session) {
      router.push(`/sign-in?next=${encodeURIComponent("/pricing")}`);
      return;
    }
    const userRole = (session.user as typeof session.user & { role?: string }).role;
    if (userRole !== role) {
      toast.error(`This plan is for ${role} accounts. Your account is registered as ${userRole ?? "student"}.`);
      return;
    }
    setLoading(true);
    try {
      const { url } = await apiRequest<{ url: string }>("/api/payments/checkout", {
        method: "POST",
        body: JSON.stringify({ role }),
      });
      window.location.assign(url);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not start checkout.");
      setLoading(false);
    }
  }

  return <button className="button" disabled={loading} onClick={subscribe} type="button">{loading ? "Opening checkout…" : `Choose ${role} Pro`} {!loading && <ArrowRight size={16} />}</button>;
}
