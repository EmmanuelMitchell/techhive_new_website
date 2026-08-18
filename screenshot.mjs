import { chromium } from "playwright";
import path from "node:path";

const outDir = path.resolve(process.argv[2] || ".");
const pages = [
  { path: "/", name: "home" },
  { path: "/about", name: "about" },
  { path: "/services", name: "services" },
  { path: "/partners", name: "partners" },
  { path: "/contact", name: "contact" },
];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();

const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`[console] ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`[pageerror] ${err.message}`));

for (const p of pages) {
  for (const mode of ["light", "dark"]) {
    await page.goto(`http://localhost:5173${p.path}`, { waitUntil: "networkidle" });
    if (mode === "dark") {
      await page.evaluate(() => document.documentElement.classList.add("dark"));
      await page.waitForTimeout(400);
    } else {
      await page.evaluate(() => document.documentElement.classList.remove("dark"));
      await page.waitForTimeout(400);
    }
    await page.waitForTimeout(400);
    // Scroll through the page so scroll-triggered Reveal/IntersectionObserver
    // animations fire before the full-page screenshot is taken.
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 400) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    const file = path.join(outDir, `${p.name}-${mode}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(`saved ${file}`);
  }
}

await browser.close();

if (errors.length) {
  console.log("\n--- console/page errors ---");
  for (const e of errors) console.log(e);
} else {
  console.log("\nNo console/page errors detected.");
}
