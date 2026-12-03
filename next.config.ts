import type { NextConfig } from "next";

// Hosts allowed to serve campaign images (the Laravel API / storage / CDN).
// Defaults to the API host; add more with CAMPAIGN_IMAGE_HOSTS=cdn.example.com,other.example.com
const imageHosts = new Set<string>(
  (process.env.CAMPAIGN_IMAGE_HOSTS ?? "").split(",").map((h) => h.trim()).filter(Boolean),
);
try {
  if (process.env.GRAPHQL_API_URL) imageHosts.add(new URL(process.env.GRAPHQL_API_URL).hostname);
} catch {
  /* invalid URL: ignore, sample images still work */
}

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [...imageHosts].map((hostname) => ({ protocol: "https" as const, hostname })),
  },
};

export default nextConfig;
