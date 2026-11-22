"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardWorkspace } from "@/components/dashboard-workspace";
import { authClient } from "@/lib/auth-client";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const role = (session?.user as (NonNullable<typeof session>["user"] & { role?: string }) | undefined)?.role;

  useEffect(() => {
    if (isPending || !role) return;
    if (role === "student" || role === "tutor" || role === "admin") router.replace(`/dashboard/${role}`);
  }, [isPending, role, router]);

  return <DashboardWorkspace page="overview" />;
}
