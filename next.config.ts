import type { NextConfig } from "next";

/**
 * Static-first configuration.
 * - On Vercel: every page is pre-rendered at build time (SSG); "/" redirects to "/en".
 * - STATIC_EXPORT=1 produces a plain static site in ./out (any static host).
 */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: isExport,
  images: { formats: ["image/avif", "image/webp"], unoptimized: isExport },
  ...(isExport
    ? { output: "export" as const }
    : {
        async redirects() {
          return [
            { source: "/", destination: "/en", permanent: false },
            // the ONCF internship is now the Experience page
            { source: "/:lang(en|fr)/projects/gsm-r-oncf", destination: "/:lang/experience", permanent: true },
          ];
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
