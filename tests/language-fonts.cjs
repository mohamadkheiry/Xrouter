// Run against an isolated Xrouter instance with Chrome installed.
// node tests/language-fonts.cjs [loopback port]
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");

async function main() {
  const port = Number(process.argv[2] || 21128);
  assert.ok(Number.isInteger(port) && port > 0 && port < 65536);
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 840 } });
    const dialog = page.getByRole("dialog");
    const picker = dialog.getByRole("combobox");
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (!response.url().includes("/fonts/")) return;
      // Reload may revalidate the cached face instead of returning the bytes again.
      if (!response.ok() && response.status() !== 304) errors.push([response.status(), response.url()]);
    });

    async function open() {
      await page.locator('button[aria-haspopup="dialog"][data-i18n-skip]').click();
      await picker.waitFor();
    }
    async function change(locale) {
      await dialog.locator('button bdi[lang="' + locale + '"]').click();
      await page.waitForFunction(lang =>
        document.documentElement.lang === lang &&
        document.querySelector('[role="dialog"][aria-busy="false"] p[lang]')?.lang === lang,
      locale);
      assert.equal(await page.locator("html").getAttribute("dir"),
        ["ar", "fa", "he", "ur"].includes(locale) ? "rtl" : "ltr");
      assert.equal(await dialog.locator('[aria-pressed="true"] bdi').getAttribute("lang"), locale);
      assert.ok(await dialog.evaluate(el => Array.from(el.querySelectorAll("button,select,[data-language-scroll]"))
        .every(node => node.scrollWidth <= node.clientWidth + 1)), locale);
    }
    async function checkFont(id, family) {
      await picker.selectOption(id);
      const loaded = await dialog.locator("p[lang]").evaluate(async (sample, name) => {
        if (!getComputedStyle(sample).fontFamily.includes(name)) return false;
        const faces = await document.fonts.load('16px "' + name + '"', sample.textContent);
        return faces.length > 0 && faces.every(face => face.status === "loaded");
      }, family);
      assert.ok(loaded, family);
    }

    await page.goto("http://127.0.0.1:" + port + "/login", { timeout: 120000 });
    await open();
    await change("fa");
    await checkFont("vazir", "Vazirmatn Variable");
    await change("en");
    await checkFont("inter", "Inter Variable");
    await page.reload();
    await open();
    assert.equal(await picker.inputValue(), "inter");
    await change("fa");
    assert.equal(await picker.inputValue(), "vazir");

    await page.setViewportSize({ width: 375, height: 760 });
    const locales = await dialog.locator("button bdi[lang]").evaluateAll(nodes => nodes.map(n => n.lang));
    assert.equal(new Set(locales).size, 35);
    const scripts = {
      ar: ["naskh", "Noto Naskh Arabic"], he: ["hebrew", "Noto Sans Hebrew"],
      th: ["thai", "Noto Sans Thai"], km: ["khmer", "Noto Sans Khmer"],
      bn: ["bengali", "Noto Sans Bengali"], hi: ["devanagari", "Noto Sans Devanagari"],
    };
    for (const locale of locales) {
      await change(locale);
      if (scripts[locale]) {
        const [id, family] = scripts[locale];
        await checkFont(id, family + " Variable");
      }
    }
    await change("fa");
    await picker.selectOption("default");
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await open();
    assert.equal(await picker.inputValue(), "default");
    assert.deepEqual(errors, []);
    console.log("Verified", locales.length, "locales, eight font families, reload, reset and direction.");
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
