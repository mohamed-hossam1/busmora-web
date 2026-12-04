import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  localePrefix: "always",
  // The URL is authoritative; unprefixed visits consistently start in Arabic.
  localeDetection: false,
  // Metadata and sitemap use the configured origin, never the request Host.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
