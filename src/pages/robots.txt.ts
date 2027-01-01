import { site } from "../content/site";
export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${site.url}/sitemap-index.xml\n` : ""}`);
