import type { Metadata, MetadataRoute } from "next";
import type { Locale } from "@/shared/i18n";
import { languageAlternates, localizedUrl } from "./urls";

export type LocalizedPublicPage = {
  /** Registry pathnames, including only available translations. */
  pathnames: Partial<Record<Locale, string>>;
};

/** Call from generateMetadata with server-loaded translations for the actual page. */
export function publicPageMetadata({
  locale, title, description, pathnames,
}: LocalizedPublicPage & {
  locale: Locale;
  title: string;
  description: string;
}): Metadata {
  const pathname = pathnames[locale];
  if (pathname === undefined) throw new Error("Missing pathname for the current translated page");
  const canonical = localizedUrl(locale, pathname);

  return {
    title,
    description,
    ...(canonical && {
      alternates: { canonical, languages: languageAlternates(pathnames) },
    }),
    openGraph: {
      title, description, type: "website", locale,
      ...(canonical && { url: canonical }),
    },
    twitter: { card: "summary", title, description },
  };
}

export function publicPageSitemap(pages: LocalizedPublicPage[]): MetadataRoute.Sitemap {
  return pages.flatMap(({ pathnames }) => {
    const languages = languageAlternates(pathnames);
    if (!languages) return [];
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
