#!/usr/bin/env node
/**
 * Generates public/sitemap.xml from src/data/entries.json.
 * Run automatically as part of `npm run build` via the prebuild hook.
 */

import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ancestralknowledge.ai";

const entries = JSON.parse(
  readFileSync(join(root, "src/data/entries.json"), "utf-8")
);

const staticRoutes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/library/", priority: "0.9", changefreq: "daily" },
  { path: "/chat/", priority: "0.8", changefreq: "weekly" },
  { path: "/about/", priority: "0.6", changefreq: "monthly" },
];

const entryRoutes = entries.map((e) => ({
  path: `/library/${e.slug}/`,
  priority: "0.7",
  changefreq: "monthly",
}));

const allRoutes = [...staticRoutes, ...entryRoutes];
const today = new Date().toISOString().split("T")[0];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(join(root, "public/sitemap.xml"), xml, "utf-8");
console.log(`sitemap.xml written — ${allRoutes.length} URLs`);
