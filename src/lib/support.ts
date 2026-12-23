/**
 * Telegram support configuration and shared customer-support copy.
 *
 * Telegram usernames are public identifiers, not secrets. Values are validated
 * before being used in links so malformed configuration cannot inject markup.
 */
const TELEGRAM_USERNAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_]{4,31}$/;

export const TELEGRAM_SUPPORT_COPY = {
  heading: "Have a question or feedback?",
  description:
    "Found an issue in a guide, have a topic you would like covered, or want to share a suggestion? Get in touch on Telegram.",
  cta: "Contact me on Telegram",
  reminder:
    "For your privacy, do not send confidential information through Telegram. This includes passwords, API keys, private source code, customer data, and bank credentials.",
} as const;

export function normalizeTelegramUsername(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const username = value.trim().replace(/^@/, "");
  return TELEGRAM_USERNAME_PATTERN.test(username) ? username : null;
}

export function buildTelegramProfileUrl(value: unknown): string | null {
  const username = normalizeTelegramUsername(value);
  return username ? `https://t.me/${username}` : null;
}
