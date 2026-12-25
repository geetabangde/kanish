// Route and SEO integrity check. Runs with plain Node, no browser and no extra packages:
//   npm run check:site
//
// It reads src/App.jsx, public/sitemap.xml and the page files and fails (exit code 1) when:
//   - a page in App.jsx is missing from the sitemap (noindex pages excepted)
//   - a sitemap URL has no page, points to a redirect, or is listed twice
//   - an internal link or a schema URL points to a path that no route serves
//   - a www.kanishkhomeopathy.com URL or the raw phone number is written in src
// It only warns when a page's canonical tag differs from its route path or a blog route is not
// listed on the blog page.

import fs from "node:fs";
import path from "node:path";

const read = (p) => fs.readFileSync(p, "utf8");
const SITE = "https://kanishkhomeopathy.com";
const NOINDEX_PAGES = new Set(["/thank-you", "/payment-success"]);

const norm = (p) => {
  const clean = p.split("#")[0].split("?")[0];
  return clean.length > 1 ? clean.replace(/\/+$/, "") : clean || "/";
};
const walk = (dir, out = []) => {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (/\.(jsx?|mjs)$/.test(name)) out.push(full);
  }
  return out;
};
const rel = (p) => p.split(path.sep).join("/");

const errors = [];
const warnings = [];

// ---- routes from App.jsx
const app = read("src/App.jsx");
const componentFile = {};
for (const m of app.matchAll(/const\s+(\w+)\s*=\s*lazy\(\(\)\s*=>\s*import\(["']([^"']+)["']\)/g)) {
  componentFile[m[1]] = m[2];
}
for (const m of app.matchAll(/^import\s+(\w+)\s+from\s+["'](\.\/[^"']+)["']/gm)) componentFile[m[1]] = m[2];

const pages = new Map(); // normalized path -> { component, file }
const redirects = new Map(); // normalized path -> normalized target
for (const m of app.matchAll(/<Route path="([^"]+)" element=\{(.+?)\} \/>/g)) {
  const route = m[1];
  if (route === "*") continue;
  const key = norm(route);
  const nav = m[2].match(/<Navigate to="([^"]+)"/);
  if (nav) {
    redirects.set(key, norm(nav[1]));
  } else {
    const comp = m[2].match(/<(\w+)\s*\/>/)?.[1];
    let file = comp ? componentFile[comp] : undefined;
    if (file) {
      const base = path.join("src", file);
      file = [base, base + ".jsx", base + ".js"].find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
    }
    if (pages.has(key)) errors.push(`Route declared twice: ${route}`);
    pages.set(key, { component: comp, file });
  }
}

// ---- sitemap
const sitemapPaths = [...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
  const url = m[1].trim();
  if (!url.startsWith(SITE)) errors.push(`Sitemap URL is not on ${SITE}: ${url}`);
  return norm(url.replace(SITE, "") || "/");
});
const seenSitemap = new Set();
for (const p of sitemapPaths) {
  if (seenSitemap.has(p)) errors.push(`Sitemap lists a URL twice: ${p}`);
  seenSitemap.add(p);
  if (redirects.has(p)) errors.push(`Sitemap lists a URL that redirects to ${redirects.get(p)}: ${p}`);
  else if (!pages.has(p)) errors.push(`Sitemap URL has no page in App.jsx: ${p}`);
}
for (const p of pages.keys()) {
  if (!seenSitemap.has(p) && !NOINDEX_PAGES.has(p)) errors.push(`Page is missing from sitemap.xml: ${p}`);
}

// ---- canonical tag against the route
for (const [p, { file }] of pages) {
  if (!file || !fs.existsSync(file)) continue;
  const canonical = read(file).match(/canonical=["']([^"']+)["']/)?.[1];
  if (canonical && norm(canonical.replace(SITE, "") || "/") !== p) {
    warnings.push(`Canonical differs from route: ${p} -> ${canonical.replace(SITE, "")}  (${rel(file)})`);
  }
}

// ---- internal links and schema URLs must point at a route
const known = new Set([...pages.keys(), ...redirects.keys()]);
const isAsset = (p) => /\.[a-z0-9]{2,5}$/i.test(p) || /^\/(images|assets|src|videos)\//.test(p);
const files = walk("src");
const routedFiles = new Set(
  Object.values(componentFile)
    .map((f) => {
      const base = path.join("src", f);
      return [base, base + ".jsx", base + ".js"].find((x) => fs.existsSync(x) && fs.statSync(x).isFile());
    })
    .filter(Boolean)
    .map((f) => path.resolve(f)),
);
for (const file of files) {
  const source = read(file);
  const text = source.replace(/\/\*[\s\S]*?\*\//g, ""); // ignore commented-out code
  if (rel(file).startsWith("src/Pages/") && !routedFiles.has(path.resolve(file))) {
    warnings.push(`Page file is not used in App.jsx: ${rel(file)}`);
    continue;
  }
  const seen = new Set();
  const check = (p, kind) => {
    if (p.includes("${") || isAsset(p)) return;
    const key = norm(p);
    if (!known.has(key) && !seen.has(key + kind)) {
      seen.add(key + kind);
      errors.push(`${kind} points to a path no route serves: ${p}  (${rel(file)})`);
    }
  };
  for (const m of text.matchAll(/\b(?:to|href)="(\/[^"]*)"/g)) check(m[1], "Link");
  for (const m of text.matchAll(/https:\/\/kanishkhomeopathy\.com(\/[^"'`\s<)\\]*)/g)) check(m[1], "URL");
  if (source.includes("www.kanishkhomeopathy.com")) errors.push(`www URL written in ${rel(file)} (use ${SITE})`);
  if (source.includes("9548489614") && !rel(file).endsWith("src/config/site.js")) {
    errors.push(`Phone number written out in ${rel(file)} (import it from src/config/site.js)`);
  }
}

// ---- blog routes that are not on the blog page
const blogList = read("src/Pages/Blog.jsx");
for (const p of pages.keys()) {
  if ((p.startsWith("/news/") || p.startsWith("/blog/")) && !blogList.includes(`"${p}"`) && !blogList.includes(`"${p}/"`)) {
    warnings.push(`Blog route is not listed in src/Pages/Blog.jsx: ${p}`);
  }
}

// ---- report
console.log(`Routes: ${pages.size} pages, ${redirects.size} redirects | sitemap URLs: ${sitemapPaths.length} | files scanned: ${files.length}`);
for (const w of warnings) console.log(`  warning: ${w}`);
for (const e of errors) console.log(`  ERROR: ${e}`);
console.log(`${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
