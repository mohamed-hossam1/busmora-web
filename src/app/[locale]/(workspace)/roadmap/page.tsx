import { getWorkspaceMetadata, WorkspaceEmptyState } from "@/shared/ui/app-shell";

export function generateMetadata() {
  return getWorkspaceMetadata("roadmap");
}

export default function Page() {
  return <WorkspaceEmptyState destination="roadmap" />;
}
