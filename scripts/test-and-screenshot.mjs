import { spawn } from "child_process";
import puppeteer from "puppeteer-core";
import path from "path";
import fs from "fs";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 3456;

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("[*] Starting Next.js production server on port", PORT);
  const server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
    cwd: process.cwd(),
    stdio: "pipe",
    shell: false,
  });

  server.stdout.on("data", (d) => {
    process.stdout.write(`[next stdout] ${d}`);
  });
  server.stderr.on("data", (d) => {
    process.stderr.write(`[next stderr] ${d}`);
  });

  // Wait for server to boot
  await wait(5000);

  console.log("[*] Launching Chrome via Puppeteer-core...");
  const tempProfile = path.join(
    process.env.TEMP || "C:\\Users\\User\\AppData\\Local\\Temp",
    "chrome_prof_" + Math.random().toString(36).slice(2)
  );
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    userDataDir: tempProfile,
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  });

  try {
    const page = await browser.newPage();
    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    // 1. Desktop Test: 1440 x 900
    console.log("[*] Testing Desktop Viewport (1440x900)...");
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`http://localhost:${PORT}`, {
      waitUntil: "domcontentloaded",
      timeout: 15000,
    });
    await wait(2500);

    const desktopEval = await page.evaluate(async () => {
      await document.fonts.ready;
      const loadedFonts = [...document.fonts]
        .filter((f) => f.status === "loaded")
        .map((f) => `${f.family} (${f.style} ${f.weight})`);
      const imgs = [...document.querySelectorAll("img")].map((img) => ({
        src: img.getAttribute("src"),
        ok: img.complete && img.naturalWidth > 0,
      }));
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
        loadedFonts: [...new Set(loadedFonts)],
        brokenImages: imgs.filter((i) => !i.ok),
        totalImages: imgs.length,
      };
    });
    const desktopOverflow = desktopEval;
    console.log("[✓] Desktop Viewport Evaluation:", JSON.stringify(desktopEval, null, 2));
    await page.screenshot({ path: "public/screenshot-desktop.png", fullPage: false });

    // Scroll to and capture sections
    const sections = [
      "about",
      "skills",
      "work",
      "certifications",
      "experience",
      "achievements",
      "contact",
    ];
    for (const sec of sections) {
      await page.evaluate((s) => {
        const el = document.getElementById(s);
        if (el) el.scrollIntoView();
      }, sec);
      await wait(1200);
      if (sec === "skills") {
        await page.hover('button[aria-label^="React"]').catch(() => {});
        await wait(450);
      }
      await page.screenshot({
        path: `public/screenshot-${sec}.png`,
        fullPage: false,
      });
      console.log(`[✓] Captured public/screenshot-${sec}.png`);
      if (sec === "achievements") {
        await page.evaluate(() => {
          const el = document.getElementById("achievements");
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY;
            const travel = el.offsetHeight - window.innerHeight;
            window.scrollTo(0, top + travel * 0.85);
          }
        });
        await wait(1400);
        await page.screenshot({
          path: "public/screenshot-achievements-2.png",
          fullPage: false,
        });
        console.log("[✓] Captured public/screenshot-achievements-2.png");
      }
    }

    // 2. Mobile Test: 390 x 844
    console.log("[*] Testing Mobile Viewport (390x844)...");
    await page.setViewport({
      width: 390,
      height: 844,
      isMobile: true,
      hasTouch: true,
    });
    await page.goto(`http://localhost:${PORT}`, {
      waitUntil: "domcontentloaded",
      timeout: 15000,
    });
    await wait(2500);

    const mobileOverflow = await page.evaluate(() => {
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    console.log("[✓] Mobile Viewport Evaluation:", mobileOverflow);
    await page.screenshot({ path: "public/screenshot-mobile.png", fullPage: false });

    console.log("\n================ QUALITY AUDIT RESULTS ================");
    console.log(
      `- Desktop (1440px) Zero-Overflow: ${
        !desktopOverflow.hasOverflow ? "PASS" : "FAIL"
      }`
    );
    console.log(
      `- Mobile (390px) Zero-Overflow: ${
        !mobileOverflow.hasOverflow ? "PASS" : "FAIL"
      }`
    );
    console.log(
      `- Console Runtime Errors: ${
        consoleErrors.length === 0 ? "NONE (PASS)" : consoleErrors.join("; ")
      }`
    );
    console.log("=======================================================\n");
  } catch (err) {
    console.error("[!] Error occurred during test:", err);
  } finally {
    await browser.close();
    server.kill();
    try {
      fs.rmSync(tempProfile, { recursive: true, force: true });
    } catch {}
    process.exit(0);
  }
}

main().catch((err) => {
  console.error("[!] Test runner failed:", err);
  process.exit(1);
});
