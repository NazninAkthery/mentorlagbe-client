import { DashboardWorkspace } from "@/components/dashboard-workspace";

export default function AdminTransactionsPage() {
  return <DashboardWorkspace page="transactions" requiredRole="admin" />;
}
