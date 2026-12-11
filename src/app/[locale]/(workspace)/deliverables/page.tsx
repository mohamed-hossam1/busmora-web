import { getWorkspaceMetadata, WorkspaceEmptyState } from "@/shared/ui/app-shell";

export function generateMetadata() {
  return getWorkspaceMetadata("deliverables");
}

export default function Page() {
  return <WorkspaceEmptyState destination="deliverables" />;
}
