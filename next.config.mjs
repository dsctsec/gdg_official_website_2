import nextConstants from "next/constants.js";

const DEV_PHASE =
  nextConstants?.PHASE_DEVELOPMENT_SERVER || "phase-development-server";

/** @type {import('next').NextConfig} */
const createNextConfig = (phase) => ({
  // Keep dev server build artifacts isolated from `.next` so `next build` never corrupts running `next dev` chunks (e.g. ./611.js)
  distDir: phase === DEV_PHASE ? ".next-dev" : ".next",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Avoid Windows PackFileCacheStrategy ENOENT (.pack.gz) errors and stale CSS chunks in dev
      config.cache = { type: "memory" };
    }
    return config;
  },
});

export default createNextConfig;
