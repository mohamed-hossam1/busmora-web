import { getTranslations } from "next-intl/server";
import Image from "next/image";
import LanguageSwitcher from "@/shared/i18n/LanguageSwitcher";
import { ServiceStatus } from "@/shared/api/service-status";
import { WorkspaceNav } from "./workspace-nav";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("Workspace");

  return (
    <div className="min-h-dvh bg-sidebar text-sidebar-foreground">
      <a
        href="#workspace-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:text-foreground"
      >
        {t("skipToContent")}
      </a>
      <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar/90 px-4 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-2">
          <Image src="/brand/busmora-logo.svg" alt="" width={28} height={28} />
          <span dir="ltr" className="font-semibold">BusMora</span>
        </div>
        <div className="flex items-center gap-3">
          <ServiceStatus />
          <LanguageSwitcher className="min-h-11 min-w-11" />
        </div>
      </header>
      <div className="grid min-h-[calc(100dvh-4rem)] md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[14rem_minmax(0,1fr)]">
        <WorkspaceNav />
        <main
          id="workspace-content"
          tabIndex={-1}
          className="min-w-0 bg-background px-4 py-8 text-foreground focus-visible:outline-offset-[-4px] sm:px-8 md:my-3 md:me-3 md:rounded-2xl lg:px-12 lg:py-12"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
