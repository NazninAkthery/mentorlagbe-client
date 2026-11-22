import { DashboardWorkspace } from "@/components/dashboard-workspace";

export default function AdminTuitionsPage() {
  return <DashboardWorkspace page="tuitions" requiredRole="admin" />;
}
