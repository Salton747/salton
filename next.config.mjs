import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
const root = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  webpack(config) {
    config.resolve.alias["@"] = root;
    return config;
  },
};
