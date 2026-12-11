"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/shared/i18n";
import { destinations, type Destination } from "./destinations";

export function WorkspaceNav() {
  const pathname = usePathname();
  const t = useTranslations("Workspace");

  return (
    <nav
      aria-label={t("navigation")}
      className="grid grid-cols-2 gap-1 px-3 py-2 sm:grid-cols-3 md:grid-cols-1 md:content-start md:border-e md:border-sidebar-border md:py-4 lg:gap-2 lg:p-4"
    >
      {(Object.keys(destinations) as Destination[]).map((key) => {
        const { href, Icon } = destinations[key];
        const active = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={key}
            href={href}
            aria-current={active ? "page" : undefined}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-transparent px-2.5 py-2 text-sm font-medium text-stage-muted hover:bg-cosmic-raised hover:text-sidebar-foreground aria-[current=page]:border-sidebar-border aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-foreground aria-[current=page]:shadow-sm lg:px-4"
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span>{t(`destinations.${key}.title`)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
