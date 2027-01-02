import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");

const base = process.env.TOOLBAR_BASE_URL || "http://127.0.0.1:3059";
const widths = [
  { width: 320, height: 780 },
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});

let failed = false;

for (const { width, height } of widths) {
  const page = await browser.newPage({
    viewport: { width, height },
  });
  await page.goto(`${base}/about`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const box = await page.locator("[data-floating-toolbar]").boundingBox();
  if (!box) {
    console.error(`${width}: toolbar missing`);
    failed = true;
    await page.close();
    continue;
  }
  const center = box.x + box.width / 2;
  const viewportCenter = width / 2;
  const inside =
    box.x >= -0.5 &&
    box.y >= -0.5 &&
    box.x + box.width <= width + 0.5 &&
    box.y + box.height <= height + 0.5;
  const centered = Math.abs(center - viewportCenter) <= 2;
  console.log(
    JSON.stringify({
      width,
      x: Math.round(box.x),
      y: Math.round(box.y),
      right: Math.round(box.x + box.width),
      bottom: Math.round(box.y + box.height),
      centerDelta: Number((center - viewportCenter).toFixed(2)),
      inside,
      centered,
    }),
  );
  if (!inside || !centered) failed = true;
  await page.close();
}

await browser.close();
if (failed) process.exit(1);
