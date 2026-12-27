import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LOCALES } from "../../src/i18n/config.js";

const root = new URL("../../", import.meta.url);
const guide = locale => new URL(locale === "en" ? "README.md" : "docs/readme/" + locale + ".md", root);
const read = file => readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const english = read(guide("en"));
const blocks = text => text.match(/^\x60{3}(?:sh|text)\n[\s\S]+?^\x60{3}$/gm);
const urls = text => [...text.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]);

describe("Xrouter documentation", () => {
  it("uses English on the repository home page", () => {
    expect(english).toMatch(/^# Xrouter\n\nXrouter is /);
    expect(english).toContain("## Install from source");
    expect(blocks(english)).toHaveLength(3);
  });

  it("resolves the Persian usage link and the live and direct API examples", () => {
    const fa = new URL("i18n/README.fa_IR.md", root);
    const usage = new URL("docs/usage-by-key.md", root);
    expect(urls(read(fa)).map(link => new URL(link, fa).href)).toContain(usage.href);
    const guide = new URL("docs/live-and-direct.md", root);
    const content = read(guide);
    expect(content).toContain("/v1/live/sessions");
    expect(content).toContain("/v1/realtime");
    expect(content).toContain("GenerativeService.BidiGenerateContent");
    const links = urls(content);
    for (const name of ["usage-by-key", "rerank", "moderations", "ocr", "mistral-transcription", "stepfun"]) {
      expect(links).toContain(name + ".md");
      const example = read(new URL(name + ".md", guide));
      expect(example).toContain("http://127.0.0.1:21128");
      expect(example).not.toContain("NINEROUTER_API_KEY");
    }
  });

  it.each(LOCALES)("links %s to the other languages and uses the same commands", locale => {
    const file = guide(locale);
    const text = read(file);
    const links = urls(text);
    expect(text.startsWith("# Xrouter\n")).toBe(true);
    expect(text.match(/^## /gm)).toHaveLength(7);
    const contribution = text.split(/^## /m).at(-2);
    expect(contribution.match(/^\d+\. /gm)).toHaveLength(4);
    expect(urls(contribution)).toEqual([
      "https://github.com/mohamadkheiry/Xrouter/fork",
      "https://github.com/mohamadkheiry/Xrouter/compare",
    ]);
    expect(contribution.toLowerCase()).toContain("compare across forks");
    expect(contribution).toContain("mohamadkheiry/Xrouter:main");
    expect(contribution).toContain("Create pull request");
    expect(text.includes('dir="rtl"')).toBe(["ar", "fa", "he", "ur"].includes(locale));
    expect(text).not.toMatch(/\{[a-z]+\}/);
    expect(blocks(text)).toEqual(blocks(english));
    for (const literal of ["XROUTER_DATA_DIR", "XROUTER_PORT", "XROUTER_INITIAL_PASSWORD",
      "http://127.0.0.1:21128/v1", "%APPDATA%\\xrouter\\first-login.txt", "~/.xrouter/first-login.txt"]) {
      expect(text).toContain(literal);
    }
    const local = links.filter(link => !link.startsWith("http")).map(link => new URL(link, file));
    for (const target of local) expect(existsSync(target), target.href).toBe(true);
    const expected = LOCALES.filter(other => other !== locale).map(code => guide(code).href);
    for (const path of ["LICENSE", "XROUTER-SOURCES.md", "Start-Xrouter.cmd", "README.upstream.md"]) {
      expected.push(new URL(path, root).href);
    }
    if (locale === "en" || locale === "fa") {
      for (const path of ["docs/live-and-direct.md", "docs/usage-by-key.md"]) {
        expected.push(new URL(path, root).href);
      }
    }
    expect(local.map(url => url.href).sort()).toEqual(expected.sort());
    expect(links.filter(url => url.startsWith("http")).sort())
      .toEqual(urls(english).filter(url => url.startsWith("http")).sort());
  });
});
