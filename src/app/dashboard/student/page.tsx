import { DashboardWorkspace } from "@/components/dashboard-workspace";

export default function StudentDashboardPage() {
  return <DashboardWorkspace page="overview" requiredRole="student" />;
}
