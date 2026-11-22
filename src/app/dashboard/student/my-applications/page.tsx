import { DashboardWorkspace } from "@/components/dashboard-workspace";

export default function StudentApplicationsPage() {
  return <DashboardWorkspace page="my-applications" requiredRole="student" />;
}
