import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/shared/config/site";
import { ROUTES } from "@/shared/routes";

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  return {
    rules: { userAgent: "*", allow: ROUTES.LANDING },
    ...(origin && { sitemap: new URL(ROUTES.SITEMAP, origin).href }),
  };
}
