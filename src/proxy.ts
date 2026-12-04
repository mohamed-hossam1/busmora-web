import createMiddleware from "next-intl/middleware";
import { routing } from "@/shared/i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    "/((?!api(?:/|$)|trpc(?:/|$)|auth(?:/|$)|_next(?:/|$)|_vercel(?:/|$)|.*\\..*).*)",
    // Locale URLs may contain dots in future slugs; do not treat them as assets.
    "/(ar|en)/:path*",
  ],
};
