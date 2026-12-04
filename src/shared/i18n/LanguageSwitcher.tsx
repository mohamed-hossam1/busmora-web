"use client";

import type { MouseEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "./navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const target = locale === "ar" ? "en" : "ar";
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Common");

  function switchLocale(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Read the current URL at interaction time, retaining repeated query keys and hash.
    router.replace(`${pathname}${window.location.search}${window.location.hash}`, { locale: target });
  }

  return (
    <Link
      href={pathname}
      locale={target}
      lang={target}
      dir={target === "ar" ? "rtl" : "ltr"}
      aria-label={t("switchLanguage")}
      onClick={switchLocale}
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/20 px-3 py-2 text-sm text-white transition-colors hover:bg-white/10"
    >
      {target === "ar" ? "العربية" : "English"}
    </Link>
  );
}
