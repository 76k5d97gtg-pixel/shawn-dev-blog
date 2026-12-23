/**
 * Cloudflare Web Analytics configuration.
 *
 * The token is a public site token, not a secret. It is still validated before
 * being embedded so malformed values cannot inject attributes or markup.
 */
export const CLOUDFLARE_WEB_ANALYTICS_SCRIPT =
  "https://static.cloudflareinsights.com/beacon.min.js";

const ANALYTICS_TOKEN_PATTERN = /^[A-Za-z0-9]{16,128}$/;

export function normalizeCloudflareAnalyticsToken(
  value: unknown
): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const token = value.trim();
  return ANALYTICS_TOKEN_PATTERN.test(token) ? token : null;
}

export function buildCloudflareBeaconData(value: unknown): string | null {
  const token = normalizeCloudflareAnalyticsToken(value);
  return token ? JSON.stringify({ token }) : null;
}
