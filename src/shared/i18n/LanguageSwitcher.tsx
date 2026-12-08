"use client";

import { useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
import { cn } from "@/shared/lib/utils";
import { Link, usePathname } from "./navigation";

function subscribeToLocation(callback: () => void) {
  const navigation = (window as Window & { navigation?: EventTarget }).navigation;
  navigation?.addEventListener("currententrychange", callback);
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    navigation?.removeEventListener("currententrychange", callback);
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

export default function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const target = locale === "ar" ? "en" : "ar";
  const targetLabel = target === "ar" ? "العربية" : "English";
  const pathname = usePathname();
  const suffix = useSyncExternalStore(
    subscribeToLocation,
    () => window.location.search + window.location.hash,
    () => "",
  );

  return (
    <Link
      href={`${pathname}${suffix}`}
      locale={target}
      lang={target}
      dir={target === "ar" ? "rtl" : "ltr"}
      replace
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-white/20 px-3 py-2 text-sm text-white transition-colors hover:bg-white/10",
        className,
      )}
    >
      {targetLabel}
    </Link>
  );
}
