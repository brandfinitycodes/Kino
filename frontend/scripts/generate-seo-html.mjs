import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PUBLIC_ROUTE_SEO, resolveRouteSeo } from '../src/seo/routeSeoConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function upsertMeta(html, attrName, attrValue, content) {
  const escapedContent = escapeHtml(content);
  const tag = `<meta ${attrName}="${attrValue}" content="${escapedContent}" />`;
  const pattern = new RegExp(
    `<meta\\b[^>]*\\b${attrName}=["']${attrValue}["'][^>]*\\/?>`,
    'i'
  );
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `  ${tag}\n</head>`);
}

function upsertCanonical(html, href) {
  const escapedHref = escapeHtml(href);
  const tag = `<link rel="canonical" href="${escapedHref}" />`;
  const pattern = /<link\b[^>]*\brel=["']canonical["'][^>]*\/?>/i;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `  ${tag}\n</head>`);
}

function buildRouteHtml(baseHtml, routePath) {
  const seo = resolveRouteSeo(routePath);
  let html = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`
  );

  html = upsertCanonical(html, seo.canonicalUrl);
  html = upsertMeta(html, 'name', 'title', seo.title);
  html = upsertMeta(html, 'name', 'description', seo.description);
  html = upsertMeta(html, 'name', 'robots', seo.robots);
  html = upsertMeta(html, 'property', 'og:url', seo.canonicalUrl);
  html = upsertMeta(html, 'property', 'og:title', seo.ogTitle);
  html = upsertMeta(html, 'property', 'og:description', seo.ogDescription);
  html = upsertMeta(html, 'name', 'twitter:url', seo.canonicalUrl);
  html = upsertMeta(html, 'name', 'twitter:title', seo.ogTitle);
  html = upsertMeta(html, 'name', 'twitter:description', seo.ogDescription);

  return html;
}

const baseIndexPath = path.join(distDir, 'index.html');
if (!fs.existsSync(baseIndexPath)) {
  throw new Error(`Missing Vite build output at ${baseIndexPath}`);
}

const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');

// Preserve a canonical-free SPA shell for dynamic/private routes rewritten by Vercel
fs.writeFileSync(path.join(distDir, 'spa-fallback.html'), baseHtml, 'utf8');

const routes = Object.keys(PUBLIC_ROUTE_SEO);
for (const routePath of routes) {
  const routeHtml = buildRouteHtml(baseHtml, routePath);
  const targetFile =
    routePath === '/'
      ? baseIndexPath
      : path.join(distDir, `${routePath.replace(/^\/+/, '')}.html`);

  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, routeHtml, 'utf8');
}

console.log(`Generated canonical SEO HTML for ${routes.length} public routes + spa-fallback.html`);
