import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const output = path.join(root, "dist");
const publicFiles = [
  "index.html",
  "platform.html",
  "solutions.html",
  "hover-health.html",
  "biosafety.html",
  "living-heritage.html",
  "hover-sr.html",
  "why-hoververse.html",
  "resources.html",
  "about.html",
  "careers.html",
  "terms-of-service.html",
  "privacy-policy.html",
  "app.js",
  "styles.css",
  "site.webmanifest",
];
const publicAssets = [
  "assets/HV_Glyph_Dark.png",
  "assets/HV_Glyph_Light.webp",
  "assets/HV_Logomark_Horizontal_Dark.svg",
  "assets/HV_Logomark_Horizontal_Light.svg",
  "assets/Museum Video Map.mp4",
  "assets/favicon/android-chrome-192x192.png",
  "assets/favicon/android-chrome-512x512.png",
  "assets/favicon/apple-touch-icon.png",
  "assets/favicon/favicon-16x16.png",
  "assets/favicon/favicon-32x32.png",
  "assets/favicon/favicon.ico",
  "assets/uploads/exec_1792077036365_Aim-hold-commit.webp",
  "assets/uploads/exec_1792176283528_Surfaceware_point_gif.webp",
  "assets/visuals/homepage/gesture_01_point.webp",
  "assets/visuals/homepage/gesture_02_hover.webp",
  "assets/visuals/homepage/gesture_03_select.webp",
  "assets/visuals/homepage/healthcare_problem_solution.webp",
  "assets/visuals/homepage/homepage_hero_poster.webp",
  "assets/visuals/homepage/museum_problem_solution.webp",
  "assets/visuals/homepage/physical_ai_matrix.webp",
  "assets/visuals/platform/central_layer3_dashboard.webp",
  "assets/visuals/platform/hoveros_layer2_morph.webp",
  "assets/visuals/platform/platform_hero_poster.webp",
  "assets/visuals/platform/surfaceware_layer1_macro.webp",
  "assets/visuals/why/era_evolution_stage.webp",
];
const restrictedLinkTargets = [
  "leadership.html",
  "investors.html",
  "hoververse-market-evolution-thesis.pdf",
  "hover-os-essay.pdf",
  "ai-is-the-catalyst-hover-os-essay.pdf",
];

function stripRestrictedLinks(html) {
  const sanitized = html.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, (anchor) => {
    const href = anchor.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2] ?? "";
    return restrictedLinkTargets.some((target) => href.includes(target))
      ? ""
      : anchor;
  }).replace(/<li>\s*<\/li>/gi, "");

  if (restrictedLinkTargets.some((target) => sanitized.includes(target))) {
    throw new Error("Restricted download or route reference remains in staged HTML.");
  }
  return sanitized;
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of [...publicFiles, ...publicAssets]) {
  const destination = path.join(output, file);
  await mkdir(path.dirname(destination), { recursive: true });
  const source = path.join(root, file);
  if (file.endsWith(".html")) {
    await writeFile(destination, stripRestrictedLinks(await readFile(source, "utf8")));
  } else {
    await cp(source, destination);
  }
}

await writeFile(
  path.join(output, "robots.txt"),
  "User-agent: *\nDisallow: /\n",
);
