import type { NextConfig } from "next";
import { CHANGELOG_URL } from "./lib/site";

/* Baseline security headers. No inline-script CSP here — the framework
   injects its own inline bootstrap, so a CSP needs nonces to be worth
   adding; revisit if the site ever takes user input. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers() {
    return Promise.resolve([{ source: "/:path*", headers: securityHeaders }]);
  },
  redirects() {
    return Promise.resolve([
      { source: "/changelog", destination: CHANGELOG_URL, permanent: false },
    ]);
  },
};

export default nextConfig;
