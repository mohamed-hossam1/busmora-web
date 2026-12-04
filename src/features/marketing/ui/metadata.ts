import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/shared/i18n";
import { ROUTES } from "@/shared/routes";
import { publicPageMetadata } from "@/shared/seo/metadata";

export async function generateMarketingMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return publicPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    pathnames: { ar: ROUTES.LANDING, en: ROUTES.LANDING },
  });
}
