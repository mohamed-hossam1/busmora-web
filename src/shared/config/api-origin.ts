/** Validate the browser-reachable origin used by the public API client. */
export function parseApiOrigin(value: string | undefined): string {
  if (!value?.trim()) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is required for API access");
  }

  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    throw new Error("NEXT_PUBLIC_API_BASE_URL must be an absolute HTTP(S) origin");
  }

  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username || url.password || url.search || url.hash || url.pathname !== "/"
  ) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL must be an absolute HTTP(S) origin");
  }
  return url.origin;
}
