/**
 * Cloudflare Pages Function: locale detection.
 *
 * Replaces the former Next.js `src/proxy.ts`, which is unsupported with a
 * static export. Requests without a locale prefix (e.g. `/`, `/about`) are
 * redirected to `/<locale>/...` based on the `Accept-Language` header.
 *
 * Invocation is limited by `public/_routes.json`, so localized pages and
 * static assets are served directly from the CDN without running this code.
 */
import {
  defaultLocale,
  locales,
  type SupportedLocale,
} from "../src/lib/locales";

/** Minimal subset of Cloudflare's `EventContext` used here. */
interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

const SUPPORTED_LOCALES: ReadonlySet<string> = new Set(locales);

function isSupportedLocale(value: string): value is SupportedLocale {
  return SUPPORTED_LOCALES.has(value);
}

function hasLocalePrefix(pathname: string): boolean {
  return isSupportedLocale(pathname.split("/")[1] ?? "");
}

/** Static files and framework assets must never be redirected. */
function isAssetPath(pathname: string): boolean {
  return (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname.includes(".")
  );
}

/**
 * Picks the supported locale with the highest `q` weight from an
 * `Accept-Language` header (RFC 9110 §12.5.4). Ties keep header order.
 */
function negotiateLocale(header: string | null): SupportedLocale {
  if (!header) return defaultLocale;

  let best: SupportedLocale = defaultLocale;
  let bestWeight = 0;

  for (const entry of header.split(",")) {
    const [range = "", ...params] = entry.trim().split(";");
    const primary = range.trim().toLowerCase().split("-")[0] ?? "";
    if (!isSupportedLocale(primary)) continue;

    let weight = 1;
    for (const param of params) {
      const [key, value] = param.trim().split("=");
      if (key?.trim().toLowerCase() === "q") weight = Number(value);
    }
    if (!Number.isFinite(weight) || weight <= 0 || weight > 1) continue;

    if (weight > bestWeight) {
      best = primary;
      bestWeight = weight;
    }
  }

  return best;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request } = context;
  const url = new URL(request.url);
  const { pathname } = url;

  if (
    (request.method !== "GET" && request.method !== "HEAD") ||
    hasLocalePrefix(pathname) ||
    isAssetPath(pathname)
  ) {
    return context.next();
  }

  const locale = negotiateLocale(request.headers.get("Accept-Language"));
  const rest = pathname.replace(/\/+$/, "");
  url.pathname = `/${locale}${rest}`;

  return new Response(null, {
    status: 307,
    headers: {
      Location: url.toString(),
      // The target depends on the request's language preference.
      Vary: "Accept-Language",
      "Cache-Control": "private, no-store",
    },
  });
}
