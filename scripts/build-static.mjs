import { readFile, writeFile, mkdir, cp, rm, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'dist');
const pages = [
  'index.html', 'about.html', 'biosafety.html', 'careers.html',
  'hover-health.html', 'hover-sr.html', 'leadership.html',
  'living-heritage.html', 'platform.html', 'privacy-policy.html',
  'resources.html', 'solutions.html', 'terms-of-service.html',
  'why-hoververse.html'
];
const shared = ['styles.css', 'app.js', 'site.webmanifest'];
const sourceFiles = [...pages, ...shared];
const assetExtensions = new Set([
  '.avif', '.gif', '.ico', '.jpeg', '.jpg', '.mp4', '.pdf', '.png',
  '.svg', '.webm', '.webp', '.woff', '.woff2'
]);
const pendingPdf = 'hoververse-market-evolution-thesis.pdf';
const refs = new Set();
const pendingPdfLinks = new Map();
const unavailableLinks = new Map();

function isExternal(value) {
  return /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(value);
}

function addReference(value, sourceFile) {
  const cleaned = value.trim();
  if (!cleaned || isExternal(cleaned)) return;

  const pathname = cleaned.split(/[?#]/, 1)[0];
  if (!pathname) return;
  const resolved = pathname.startsWith('/')
    ? path.posix.normalize(pathname.slice(1))
    : path.posix.normalize(path.posix.join(path.posix.dirname(sourceFile), pathname));

  if (resolved === '..' || resolved.startsWith('../')) {
    if (pathname.includes('assets/')) throw new Error(`Asset escapes the site root: ${value} in ${sourceFile}`);
    return;
  }
  if (resolved.startsWith('assets/')) refs.add(resolved);
}

function collectReferences(text, sourceFile) {
  const attributePattern = /\b(?:src|href|poster|content|data-src|data-poster)\s*=\s*(["'])(.*?)\1/gi;
  for (const match of text.matchAll(attributePattern)) addReference(match[2], sourceFile);

  const srcsetPattern = /\b(?:srcset|data-srcset)\s*=\s*(["'])(.*?)\1/gi;
  for (const match of text.matchAll(srcsetPattern)) {
    for (const candidate of match[2].split(',')) {
      addReference(candidate.trim().split(/\s+/, 1)[0], sourceFile);
    }
  }

  const cssUrlPattern = /url\(\s*["']?([^)'"\s]+)["']?\s*\)/gi;
  for (const match of text.matchAll(cssUrlPattern)) addReference(match[1], sourceFile);

  const jsAssetPattern = /(["'`])((?:\/|\.\/)?assets\/[^"'`?#]+)\1/g;
  for (const match of text.matchAll(jsAssetPattern)) addReference(match[2], sourceFile);
}

function makeUnavailableAnchorsInert(html, targetPattern, reason, counts, file) {
  let count = 0;
  const transformed = html.replace(/<a\b[^>]*>[\s\S]*?<\/a\s*>/gi, anchor => {
    const openingTag = anchor.match(/^<a\b[^>]*>/i)?.[0];
    if (!openingTag) return anchor;
    const href = openingTag.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (!href || !targetPattern.test(href)) return anchor;

    count += 1;
    const inertOpeningTag = openingTag
      .replace(/\s+(?:href|target|rel|download)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/>$/, ' aria-disabled="true" tabindex="-1">');
    const content = anchor.slice(openingTag.length, anchor.lastIndexOf('</a'));
    return `${inertOpeningTag}${content}<span class="test-build-note">${reason}</span></a>`;
  });
  if (count) counts.set(file, (counts.get(file) ?? 0) + count);
  return transformed;
}

function preparePreviewHtml(html, file) {
  let prepared = makeUnavailableAnchorsInert(
    html,
    /hoververse-market-evolution-thesis\.pdf(?:$|[?#])/i,
    'Pending public-distribution approval',
    pendingPdfLinks,
    file
  );
  prepared = makeUnavailableAnchorsInert(
    prepared,
    /(?:^|\/)investors\.html(?:$|[?#])/i,
    'Not included in this test build',
    unavailableLinks,
    file
  );
  prepared = makeUnavailableAnchorsInert(
    prepared,
    /^https:\/\/portal\.hoververse\.ai\/login(?:$|[?#])/i,
    'Production portal unavailable in this test build',
    unavailableLinks,
    file
  );

  prepared = prepared
    .replace(/<link\b[^>]*\brel\s*=\s*(["'])canonical\1[^>]*>\s*/gi, '')
    .replace(/<meta\b[^>]*\bproperty\s*=\s*(["'])og:url\1[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*\bhref\s*=\s*(["'])https?:\/\/(?:www\.)?clarity\.ms[^"']*\1[^>]*>\s*/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, script =>
      /clarity\.ms\/tag\//i.test(script) ? '' : script
    )
    .replace(/<meta\b[^>]*>/gi, tag => tag.replace(
      /(\bcontent\s*=\s*)(["'])https:\/\/hoververse\.ai\/(assets\/[^"']+)\2/i,
      '$1$2/$3$2'
    ));

  const robots = '<meta name="robots" content="noindex, nofollow, noarchive">';
  const withRobots = prepared.replace(/<head(\s[^>]*)?>/i, match => `${match}\n    ${robots}`);
  if (withRobots === prepared) throw new Error(`Missing head element: ${file}`);
  return withRobots;
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const file of sourceFiles) {
  const source = path.join(root, file);
  const text = await readFile(source, 'utf8');
  const prepared = file.endsWith('.html') ? preparePreviewHtml(text, file) : text;
  if (file.endsWith('.html') && !/^<!doctype html>/i.test(prepared.trimStart())) {
    throw new Error(`Missing HTML doctype: ${file}`);
  }
  collectReferences(prepared, file);
  await writeFile(path.join(out, file), prepared);
}

for (const rel of refs) {
  const normalized = path.posix.normalize(rel);
  if (!normalized.startsWith('assets/') || normalized.includes('..')) {
    throw new Error(`Unsafe asset reference: ${rel}`);
  }
  if (normalized.endsWith(pendingPdf)) {
    throw new Error(`Pending-approval asset must not be included: ${rel}`);
  }
  if (!assetExtensions.has(path.extname(normalized).toLowerCase())) {
    throw new Error(`Unexpected asset type: ${rel}`);
  }

  const source = path.join(root, normalized);
  const info = await stat(source);
  if (!info.isFile()) throw new Error(`Referenced asset is not a file: ${rel}`);
  const destination = path.join(out, normalized);
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(source, destination);
}

await writeFile(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\n');

const countLinks = counts => [...counts.values()].reduce((sum, value) => sum + value, 0);
console.log(`Prepared ${pages.length} HTML pages and ${refs.size} referenced assets in dist/.`);
console.log(`Disabled ${countLinks(pendingPdfLinks)} link(s) to the pending-approval thesis.`);
console.log(`Disabled ${countLinks(unavailableLinks)} investor/production-portal link(s) in the test build.`);
