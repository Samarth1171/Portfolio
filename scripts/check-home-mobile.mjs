import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");

const base = process.env.HOME_MOBILE_BASE_URL || "http://127.0.0.1:3065";
const widths = [
  { width: 320, height: 720 },
  { width: 360, height: 740 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});

let failed = false;

function overlaps(a, b) {
  return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
}

async function swipeUp(page, x, y) {
  const session = await page.context().newCDPSession(page);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y }],
  });
  for (let step = 1; step <= 8; step += 1) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x, y: y - step * 28 }],
    });
  }
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await session.detach();
}

for (const { width, height } of widths) {
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: true,
    isMobile: true,
  });
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  const intro = page.locator("button:visible", { hasText: "Have a look" });
  if (await intro.count()) {
    await intro.click();
    await page.waitForTimeout(500);
  }

  const touchAction = await page.locator("[data-comment-section='hero'] .touch-pan-y").evaluate(
    (node) => getComputedStyle(node).touchAction,
  );
  if (touchAction !== "pan-y") {
    console.error(`${width}: canvas touch-action is ${touchAction}`);
    failed = true;
  }

  const boxes = await page.evaluate(() => {
    const rect = (node) => {
      const box = node.getBoundingClientRect();
      return {
        top: box.top,
        bottom: box.bottom,
        left: box.left,
        right: box.right,
      };
    };
    const name = [...document.querySelectorAll("[data-name-mark]")].find(
      (node) => node.getBoundingClientRect().width > 40,
    );
    const tagline = [...document.querySelectorAll("p")].find((node) =>
      node.textContent?.includes("Learning through"),
    );
    const ctas = [...document.querySelectorAll("[data-hero-ctas] a")];
    return {
      greeting: rect(document.querySelector("[data-hero-greeting]")),
      name: name ? rect(name) : null,
      tagline: tagline ? rect(tagline) : null,
      ctas: ctas.map(rect),
      hint: rect(document.querySelector("[data-zoom-hint]")),
      toolbar: rect(document.querySelector("[data-floating-toolbar]")),
      blogs: rect([...document.querySelectorAll("button")].find((node) => node.textContent === "Blogs")),
      details: rect([...document.querySelectorAll("button")].find((node) => node.textContent === "Details")),
    };
  });

  const named = [
    ["greeting", boxes.greeting],
    ["name", boxes.name],
    ["tagline", boxes.tagline],
    ["hint", boxes.hint],
    ["toolbar", boxes.toolbar],
    ["blogs", boxes.blogs],
    ["details", boxes.details],
    ...boxes.ctas.map((box, index) => [`cta-${index}`, box]),
  ];
  for (let i = 0; i < named.length; i += 1) {
    for (let j = i + 1; j < named.length; j += 1) {
      const [leftName, left] = named[i];
      const [rightName, right] = named[j];
      if (!left || !right) {
        console.error(`${width}: missing ${!left ? leftName : rightName}`);
        failed = true;
        continue;
      }
      if (overlaps(left, right)) {
        console.error(`${width}: ${leftName} overlaps ${rightName}`);
        failed = true;
      }
    }
  }

  const hero = await page.locator("[data-comment-section='hero']").boundingBox();
  const startX = hero.x + hero.width / 2;
  const startY = hero.y + hero.height * 0.62;
  const before = await page.evaluate(() => window.scrollY);
  await swipeUp(page, startX, startY);
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => {
    const next = [...document.querySelectorAll("[data-comment-section]")].find(
      (node) => node.getAttribute("data-comment-section") !== "hero",
    );
    const nextBox = next?.getBoundingClientRect();
    return {
      scrollY: window.scrollY,
      nextVisible: Boolean(nextBox && nextBox.top < window.innerHeight && nextBox.bottom > 0),
    };
  });
  if (!(after.scrollY > before + 24)) {
    console.error(`${width}: swipe did not scroll, scrollY ${before} -> ${after.scrollY}`);
    failed = true;
  } else if (!after.nextVisible) {
    console.error(`${width}: next section not visible after swipe`);
    failed = true;
  } else {
    console.log(`${width}: scrolled to ${Math.round(after.scrollY)}, hero text clear`);
  }
  await page.close();
}

await browser.close();
if (failed) process.exit(1);
