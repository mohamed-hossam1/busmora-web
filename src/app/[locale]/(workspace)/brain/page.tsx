import { getWorkspaceMetadata, WorkspaceEmptyState } from "@/shared/ui/app-shell";

export function generateMetadata() {
  return getWorkspaceMetadata("brain");
}

export default function Page() {
  return <WorkspaceEmptyState destination="brain" />;
}
