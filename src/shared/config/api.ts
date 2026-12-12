import { parseApiOrigin } from "./api-origin";

/** NEXT_PUBLIC values are fixed into browser code when Next.js builds the app. */
export const publicApiConfig = {
  baseUrl: parseApiOrigin(process.env.NEXT_PUBLIC_API_BASE_URL),
} as const;
