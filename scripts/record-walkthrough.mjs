import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "artifacts", "video");
const rawDir = path.join(outputDir, "raw");
const webmPath = path.join(outputDir, "oud-atlas-walkthrough.webm");
const baseUrl = process.env.WALKTHROUGH_BASE_URL ?? "http://127.0.0.1:3000";

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function glide(page, pixels, step = 420, delay = 260) {
  let remaining = pixels;

  while (remaining > 0) {
    const delta = Math.min(step, remaining);
    await page.mouse.wheel(0, delta);
    await wait(delay);
    remaining -= delta;
  }
}

async function featureRoute(page, route) {
  await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
  await wait(1200);
}

await mkdir(rawDir, { recursive: true });

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
});

const context = await browser.newContext({
  viewport: { width: 1440, height: 960 },
  screen: { width: 1440, height: 960 },
  colorScheme: "dark",
  recordVideo: {
    dir: rawDir,
    size: { width: 1440, height: 960 },
  },
});

const page = await context.newPage();

await featureRoute(page, "/");
await glide(page, 1800, 380, 300);
await wait(500);

await featureRoute(page, "/directory");
await glide(page, 1250, 360, 260);
await wait(500);

await featureRoute(page, "/fragrance/baccarat-rouge-540");
await glide(page, 900, 320, 300);
await wait(500);

await featureRoute(page, "/forum");
await glide(page, 1200, 360, 270);
await wait(500);

await featureRoute(page, "/brands");
await glide(page, 1250, 360, 270);
await wait(700);

const video = page.video();
await context.close();
await browser.close();

if (!video) {
  throw new Error("Walkthrough video was not captured.");
}

const recordedPath = await video.path();
await cp(recordedPath, webmPath);
