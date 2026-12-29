import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "docs", "screenshots");
mkdirSync(out, { recursive: true });

function readEnv(name) {
  const text = readFileSync(path.join(root, ".env.local"), "utf8");
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`${name}=`));
  return line ? line.slice(name.length + 1).trim() : "";
}

const password = readEnv("SHOPIFY_STOREFRONT_PASSWORD");
if (!password) {
  throw new Error("SHOPIFY_STOREFRONT_PASSWORD is missing from .env.local");
}

const store = "https://paw-pine-commerce-dev.myshopify.com";

async function enterStore(page) {
  await page.goto(`${store}/password`, { waitUntil: "networkidle" });
  const field = page.getByLabel(/enter store password/i);
  if (await field.isVisible().catch(() => false)) {
    await field.fill(password);
    await page.getByRole("button", { name: /^enter$/i }).click();
    await page.waitForURL((url) => !url.pathname.includes("/password"), {
      timeout: 15000,
    });
  }
}

async function shoot(page, name) {
  await page.screenshot({
    path: path.join(out, `${name}.png`),
    fullPage: true,
    animations: "disabled",
  });
}

const browser = await chromium.launch();
const page = await browser.newPage();

await enterStore(page);

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${store}/`, { waitUntil: "networkidle" });
await shoot(page, "liquid-home-1440");

await page.goto(`${store}/products/ceramic-dish`, { waitUntil: "networkidle" });
await page.getByLabel(/finnish postal code/i).fill("00200");
await page.getByRole("button", { name: /check availability/i }).click();
await page.getByText(/demonstration options for this postal code/i).waitFor();
await page.getByRole("heading", { name: /you might also like/i }).waitFor();
await page.waitForTimeout(1500);
await shoot(page, "liquid-product-1440");

await page.setViewportSize({ width: 375, height: 812 });
await page.goto(`${store}/`, { waitUntil: "networkidle" });
await shoot(page, "liquid-home-375");

await page.goto(`${store}/products/ceramic-dish`, { waitUntil: "networkidle" });
await page.getByLabel(/finnish postal code/i).fill("00200");
await page.getByRole("button", { name: /check availability/i }).click();
await page.getByText(/demonstration options for this postal code/i).waitFor();
await page.waitForTimeout(1500);
await shoot(page, "liquid-product-375");

await browser.close();
console.log("Wrote Liquid demo screenshots to docs/screenshots");
