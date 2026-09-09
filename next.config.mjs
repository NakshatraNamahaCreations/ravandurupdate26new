import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    // Next 16 defaults this to [75] and coerces anything else to the nearest
    // entry; the emblem and the pack shots are served above that.
    qualities: [75, 95, 100],
  },
};

export default nextConfig;
