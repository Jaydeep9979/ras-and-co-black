import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/content/site.ts";

const missing = [
  !site.url && "url",
  !site.email && "email",
  !site.arn && "arn",
  !site.frn && "frn",
  site.offices.some((o) => !o.address) && "office addresses",
].filter(Boolean);
if (missing.length) console.warn(`[launch] Still to fill in src/content/site.ts: ${missing.join(", ")}`);

export default defineConfig({
  ...(site.url && { site: site.url, integrations: [sitemap()] }),
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  // The CSS minifier folds animation-timeline into the animation shorthand, which browsers reject
  vite: { build: { cssMinify: false } },
  devToolbar: { enabled: false },
});
