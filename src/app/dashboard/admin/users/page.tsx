import { DashboardWorkspace } from "@/components/dashboard-workspace";

export default function AdminUsersPage() {
  return <DashboardWorkspace page="users" requiredRole="admin" />;
}
