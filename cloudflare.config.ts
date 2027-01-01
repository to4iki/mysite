import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mysite",
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    compatibilityDate: "2026-08-04",
    compatibilityFlags: ["nodejs_compat"],
    workersDev: false,
    domains: ["to4iki.com"],
    observability: {
      enabled: true,
    },
  },
});
