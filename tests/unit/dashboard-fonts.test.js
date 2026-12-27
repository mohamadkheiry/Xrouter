import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOCALES } from "../../src/i18n/config.js";
import { FONT_LABELS } from "../../src/i18n/fontLabels.js";
import { applyTypography, fontOptions, readFont, saveFont } from "../../src/i18n/fonts.js";

describe("language-specific dashboard fonts", () => {
  let values, root;
  beforeEach(() => {
    values = new Map();
    vi.stubGlobal("window", { localStorage: {
      getItem: key => values.get(key),
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key),
    } });
    root = { style: {
      setProperty(key, value) { this[key] = value; },
      removeProperty(key) { delete this[key]; },
    } };
    vi.stubGlobal("document", { documentElement: root });
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(LOCALES)("provides labels, a preview and usable options for %s", locale => {
    expect(FONT_LABELS[locale]).toHaveLength(5);
    expect(FONT_LABELS[locale].every(text => text.trim())).toBe(true);
    const options = fontOptions(locale);
    expect(options.length).toBeGreaterThanOrEqual(3);
    expect(options[0].id).toBe("default");
    for (const { id, stack } of options.slice(1)) {
      expect(saveFont(locale, id)).toBe(id);
      expect(root.style["--xr-font"]).toBe(stack);
      expect(root.lang).toBe(locale);
      expect(root.dir).toBe(["fa", "he", "ar", "ur"].includes(locale) ? "rtl" : "ltr");
    }
    expect(saveFont(locale, "default")).toBe("default");
    expect(root.style["--xr-font"]).toBeUndefined();
    expect(values.size).toBe(0);
  });

  it("restores different fonts across direction switches and resets only one", () => {
    saveFont("fa", "vazir");
    saveFont("en", "inter");
    expect(root.dir).toBe("ltr");
    expect(applyTypography("fa")).toBe("vazir");
    expect(root.dir).toBe("rtl");
    saveFont("fa", "default");
    expect(readFont("en")).toBe("inter");
    expect(readFont("fa")).toBe("default");
  });

  it("ignores arbitrary CSS, unknown IDs and fonts from other scripts", () => {
    for (const value of ["url(https://example.invalid)", "constructor", "inter", "vazir"]) {
      values.set("xrouter.font.ja", value);
      expect(applyTypography("ja")).toBe("default");
      expect(saveFont("ja", value)).toBeUndefined();
      expect(root.style["--xr-font"]).toBeUndefined();
    }
  });

  it("keeps a session preference if storage is blocked", () => {
    Object.defineProperty(window, "localStorage", { get() { throw Error("blocked"); } });
    expect(saveFont("ur", "naskh")).toBe("naskh");
    applyTypography("en");
    expect(applyTypography("ur")).toBe("naskh");
    expect(saveFont("ur", "default")).toBe("default");
  });
});
