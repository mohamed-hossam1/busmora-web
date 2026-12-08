import { getWorkspaceMetadata, WorkspaceEmptyState } from "@/shared/ui/app-shell";

export function generateMetadata() {
  return getWorkspaceMetadata("settings");
}

export default function Page() {
  return <WorkspaceEmptyState destination="settings" />;
}
