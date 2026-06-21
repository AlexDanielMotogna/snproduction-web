import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A package-lock.json in a parent folder confused Next's workspace-root
  // detection; pin it to this project.
  outputFileTracingRoot: __dirname,
  images: {
    // Mock data uses picsum.photos placeholders. When we wire up Cloudflare R2 /
    // Stream we'll add those hostnames here (or use a custom loader).
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
