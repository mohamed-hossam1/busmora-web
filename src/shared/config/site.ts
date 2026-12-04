/** No guessed origin: absolute SEO URLs are omitted until deployment config exists. */
export function getSiteOrigin(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return undefined;

  const url = new URL(value);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username || url.password || url.search || url.hash ||
    url.pathname !== "/"
  ) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute HTTP(S) site origin");
  }
  return url.origin;
}
