import { getSiteOrigin } from "@/shared/config/site";
import { getPathname, routing, type Locale } from "@/shared/i18n";

/** Pass an unprefixed registry pathname with already encoded dynamic segments. */
export function localizedUrl(locale: Locale, pathname: string): string | undefined {
  const origin = getSiteOrigin();
  if (!origin) return undefined;
  const path = getPathname({ locale, href: pathname });
  return new URL(path, origin).href.replace(/\/$/, "");
}

export function languageAlternates(pathnames: Partial<Record<Locale, string>>) {
  if (!getSiteOrigin()) return undefined;
  return Object.fromEntries(
    routing.locales
      .filter((locale) => pathnames[locale] !== undefined)
      .map((locale) => [locale, localizedUrl(locale, pathnames[locale]!)!]),
  );
}
