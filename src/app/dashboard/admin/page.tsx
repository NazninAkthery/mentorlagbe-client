import { DashboardWorkspace } from "@/components/dashboard-workspace";

export default function AdminDashboardPage() {
  return <DashboardWorkspace page="overview" requiredRole="admin" />;
}
