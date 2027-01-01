import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Astro 7.5.8 (latest, verified 2027-01-01 via npm view astro version).
// Node 26 (see .nvmrc / .node-version, and Vercel nodeVersion).
export default defineConfig({
  // Live domain, bought 2027-01-01 in GoDaddy (expiry pending confirmation).
  // `agents.index` was the old brand, not a registrable domain (.index TLD
  // does not exist in the root zone). Do not use https://agents.index anywhere.
  site: "https://theagentsfeed.com",
  integrations: [sitemap()],
});
