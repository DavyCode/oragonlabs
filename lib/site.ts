import type { Metadata } from "next";

/**
 * Canonical origin for metadata, sitemap and robots.
 *
 * Set NEXT_PUBLIC_SITE_URL in Vercel once the real domain is attached.
 * Until then preview/production builds fall back to the deployment URL
 * Vercel injects, so absolute URLs are never wrong-by-default.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "Oragonlabs";
/** The open-source Oragon SDK: code, README and the published benchmarks. */
export const GITHUB_URL = "https://github.com/OragonLabs/oragon-sdk";
/** The same repository on GitHub's API, for its star count. */
export const GITHUB_API_URL = "https://api.github.com/repos/OragonLabs/oragon-sdk";
/** What changed in each release, SDK and engine. /changelog redirects here. */
export const CHANGELOG_URL = `${GITHUB_URL}/blob/main/CHANGELOG.md`;

/**
 * The Oragon console (sign up, sign in, password reset, dashboard, docs).
 * To point a local build at a local console, set NEXT_PUBLIC_CONSOLE_URL
 * (e.g. http://127.0.0.1:8020, from `make web` in the server repository).
 */
export const CONSOLE_URL = (
  process.env.NEXT_PUBLIC_CONSOLE_URL || "https://sdk-app.oragonlabs.com"
).replace(/\/$/, "");
export const SIGN_IN_URL = `${CONSOLE_URL}/login`;
/** Where a developer makes a free account, e.g. after 10 million chat tokens. */
export const SIGN_UP_URL = `${CONSOLE_URL}/signup`;
/** The SDK docs, public on the console: no account needed to read them. */
export const DOCS_URL = `${CONSOLE_URL}/docs`;
/** A signed-in developer's account page on the console. */
export const DASHBOARD_URL = `${CONSOLE_URL}/dashboard`;
/**
 * Set by the console on the oragonlabs.com domain while someone is signed
 * in there (it holds no token, only that fact, and ends with the sign-in).
 * The nav reads it to show Dashboard instead of Sign in / Sign up.
 */
export const SIGNED_IN_COOKIE = "oragon_signed_in";

/** The share card (app/opengraph-image.tsx). Next attaches it only to the
 *  homepage once a page has its own `openGraph`, so pages name it. */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Oragonlabs | An AI research lab for the real world",
};

/**
 * Per-page metadata. The root layout's `openGraph` block is inherited
 * wholesale by any page that doesn't define its own, so pages that skip
 * this would share the homepage's share card.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      locale: "en_US",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [SHARE_IMAGE],
    },
  };
}

/** Routes in the public sitemap, in crawl-priority order. */
export const ROUTES = [
  { path: "/", priority: 1 },
  { path: "/labs", priority: 0.9 },
  { path: "/labs/notes", priority: 0.7 },
  { path: "/models", priority: 0.8 },
  { path: "/products", priority: 0.8 },
  { path: "/sdk", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  // Hidden for now, with the page: { path: "/investors", priority: 0.6 },
] as const;
