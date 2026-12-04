import type { MetadataRoute } from "next";
import { ROUTES } from "@/shared/routes";
import { publicPageSitemap } from "@/shared/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPageSitemap([{ pathnames: { ar: ROUTES.LANDING, en: ROUTES.LANDING } }]);
}
