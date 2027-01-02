import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.env.DASHBOARD_BASE_URL || "http://127.0.0.1:3071";
const slug = process.env.ADMIN_SLUG;
const password = process.env.ADMIN_PASSWORD;

if (!slug || !password) {
  console.error("ADMIN_SLUG and ADMIN_PASSWORD are required for the dashboard check.");
  process.exit(1);
}

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});

const page = await browser.newPage({ viewport: { width: 1440, height: 980 } });
const stamp = Date.now();
const failures = [];

function check(name, ok, detail = "") {
  if (!ok) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}

try {
  await page.goto(`${base}/${slug}`, { waitUntil: "networkidle" });
  check("sign-in screen", await page.getByRole("heading", { name: "Sign in to your dashboard" }).isVisible());
  await page.getByLabel("Email").fill("owner@example.com");
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.getByRole("heading", { name: "Overview" }).waitFor({ timeout: 15000 });
  check("login", await page.getByRole("heading", { name: "Overview" }).isVisible());

  const commentText = `Dashboard comment ${stamp}`;
  const commentResponse = await page.request.post(`${base}/api/comments`, {
    data: {
      page: "/",
      sectionId: "hero",
      x: 0.42,
      y: 0.38,
      width: 0.2,
      height: 0.16,
      text: commentText,
      name: "Playwright visitor",
    },
  });
  check("comment stored", commentResponse.ok(), String(commentResponse.status()));

  await page.reload({ waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Comments", exact: true }).click();
  await page.getByText(commentText).first().waitFor({ timeout: 10000 });
  check("view comments", await page.getByText(commentText).first().isVisible());
  check("comment message", await page.getByRole("heading", { name: "Comment", exact: true }).isVisible());
  check("comment anchor", await page.getByRole("link", { name: /Open \// }).isVisible());
  check("comment time", await page.getByText(/Unread|Read/).first().isVisible());

  const enquiryMessage = `Dashboard enquiry ${stamp}`;
  const enquiryResponse = await page.request.post(`${base}/api/enquiries`, {
    data: {
      name: "Playwright visitor",
      email: "visitor@example.com",
      topic: "Job / internship",
      message: enquiryMessage,
    },
  });
  check("enquiry stored", enquiryResponse.ok(), String(enquiryResponse.status()));
  await page.reload({ waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Enquiries", exact: true }).click();
  await page.getByText(enquiryMessage).first().waitFor({ timeout: 10000 });
  check("view enquiry", await page.getByText(enquiryMessage).first().isVisible());

  await page.getByRole("button", { name: "Writing", exact: true }).click();
  await page.getByRole("button", { name: "New post +" }).click();
  const postTitle = `Playwright post ${stamp}`;
  await page.getByLabel("Post title").fill(postTitle);
  await page.getByLabel("Excerpt").fill("A short summary from the dashboard check.");
  await page.getByRole("textbox", { name: "Article content" }).click();
  await page.keyboard.type("Published from the dashboard check.");
  await page.getByRole("button", { name: "Publish" }).click();
  await page.getByRole("heading", { name: "Writing" }).waitFor({ timeout: 10000 });
  check("create and publish post", await page.getByText(postTitle).isVisible());

  const postSlug = postTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const publicPost = await page.request.get(`${base}/blog/${postSlug}`);
  check("published post is public", publicPost.ok(), String(publicPost.status()));

  await page.getByRole("button", { name: "Projects", exact: true }).click();
  await page.getByRole("button", { name: "New project +" }).click();
  const projectTitle = `Playwright project ${stamp}`;
  await page.getByLabel("Project title").fill(projectTitle);
  await page.getByLabel("Category").fill("Digital product");
  await page.getByLabel("Short description").fill("Created by the dashboard check.");

  await mkdir("/tmp/dashboard-check", { recursive: true });
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "base64",
  );
  const photoPath = "/tmp/dashboard-check/cover.png";
  await writeFile(photoPath, png);
  await page.locator('input[type="file"]').setInputFiles(photoPath);
  try {
    await page.getByText("Upload image").waitFor({ timeout: 15000 });
  } catch {
    const note = await page.locator("aside").innerText();
    throw new Error(`Photo upload did not finish. ${note.slice(0, 240)}`);
  }
  await page.getByRole("button", { name: "Save draft" }).click();
  await page.getByRole("heading", { name: "Projects" }).waitFor({ timeout: 10000 });
  check("create project with photo", await page.getByText(projectTitle).isVisible());

  await page.getByText(projectTitle, { exact: true }).locator("xpath=ancestor::div[contains(@class,'grid')][1]").getByRole("button", { name: "Edit ↗" }).click();
  await page.getByLabel("Short description").fill("Edited by the dashboard check.");
  await page.getByRole("button", { name: "Save draft" }).click();
  await page.getByRole("heading", { name: "Projects" }).waitFor({ timeout: 10000 });
  check("edit project", await page.getByText("Edited by the dashboard check.").isVisible());

  await page.screenshot({ path: "/opt/cursor/artifacts/dashboard_projects.png", fullPage: true });
} catch (error) {
  failures.push(error instanceof Error ? error.message : String(error));
  await page.screenshot({ path: "/opt/cursor/artifacts/dashboard_failure.png", fullPage: true }).catch(() => {});
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
