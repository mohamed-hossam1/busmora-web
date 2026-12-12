import { AppShell } from "@/shared/ui/app-shell";
import { ApiQueryProvider } from "@/shared/api/query-provider";

export const metadata = { robots: { index: false, follow: false } };

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <ApiQueryProvider><AppShell>{children}</AppShell></ApiQueryProvider>;
}
