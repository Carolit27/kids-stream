import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Content Security Policy: tells the browser which sources this site may load
// scripts, styles, images, etc. from. Everything is "self" because the app
// loads nothing from other domains (Nunito is self-hosted by next/font).
//
// 'unsafe-inline' for scripts is needed because Next.js adds small inline
// scripts to each page. The stricter nonce-based CSP doesn't work with Partial
// Prerendering (enabled by cacheComponents below). See
// node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md
//
// When videos/posters move to CloudFront, add that domain to img-src and
// media-src. HSTS is set in Nginx once HTTPS is on (see README).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Older-browser version of frame-ancestors 'none': no one can frame the app.
  { key: "X-Frame-Options", value: "DENY" },
  // Don't let the browser guess file types (blocks some injection tricks).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites only see our domain, never the full page address.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // A kids' video app never needs these, so switch them off entirely.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  // Pages opened from our site can't reach back into it.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Don't advertise "X-Powered-By: Next.js".
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
