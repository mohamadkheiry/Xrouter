import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);

// Compile the real card without mounting the page or fetching dashboard data.
function loadComboCard() {
  const page = new URL("../../src/app/(dashboard)/dashboard/combos/page.js", import.meta.url);
  const { transformSync } = require("next/dist/compiled/babel/core");
  const { code } = transformSync(readFileSync(page, "utf8") + "\nexport { ComboCard, patchComboStrategies };", {
    babelrc: false,
    configFile: false,
    presets: [[require("next/dist/compiled/babel/preset-react"), { runtime: "automatic" }]],
    plugins: [require("next/dist/compiled/babel/plugin-transform-modules-commonjs")],
  });
  const modules = {
    "@/shared/components": { Card: "section", Badge: "span", Select: ({ value, options }) => createElement("select", { value, readOnly: true },
      options.map((o) => createElement("option", { value: o.value, key: o.value }, o.label))) },
    "@/shared/constants/providers": { AI_PROVIDERS: {}, resolveProviderId: () => "example" },
    "@/i18n/runtime": { translate: (text) => text },
    "open-sse/providers/capabilities.js": { aggregateComboCapabilities: () => null },
  };
  const exports = {};
  const load = (id) => modules[id] ?? (["react", "react/jsx-runtime", "next/link"].includes(id) ? require(id) : {});
  new Function("require", "exports", code)(load, exports);
  return exports;
}

const { ComboCard, patchComboStrategies } = loadComboCard();
function render(activeProviders) {
  return renderToStaticMarkup(createElement(ComboCard, {
    combo: { name: "test", models: [] },
    strategy: { fallbackStrategy: "smart", routerModel: "example/router" },
    activeProviders,
    onToggleSelect: () => {},
  }));
}

describe("Smart Router setup", () => {
  it("links to the provider when the router is not configured", () => {
    expect(render([])).toContain('href="/dashboard/media-providers/systemone/example"');
  });

  it("omits the setup link when the router is connected", () => {
    const html = render([{ provider: "example", isActive: true }]);
    expect(html).toContain("Connected");
    expect(html).not.toContain("/dashboard/media-providers/");
  });
});

describe("combo routing strategy", () => {
  function card(strategy) {
    return renderToStaticMarkup(createElement(ComboCard, {
      combo: { name: "test", models: [] },
      strategy,
      globalStrategy: "round-robin",
      onToggleSelect: () => {},
    }));
  }

  it("shows the effective global strategy when there is no override", () => {
    expect(card({})).toContain('value="inherit" selected="">Inherit');
    expect(card({})).toMatch(/Inherit[^<]+Round Robin/);
  });

  it("keeps explicit fallback distinct from inheritance", () => {
    expect(card({ fallbackStrategy: "fallback" })).toContain('value="fallback" selected=""');
  });
});

describe("persisted combo overrides", () => {
  const initial = { a: { fallbackStrategy: "round-robin", routerModel: "custom" }, b: { fallbackStrategy: "smart" } };

  it("keeps an explicit fallback without changing another combo", () => {
    const next = patchComboStrategies(initial, ["a"], { fallbackStrategy: "fallback" });
    expect(next.a).toEqual({ fallbackStrategy: "fallback", routerModel: "custom" });
    expect(next.b).toEqual(initial.b);
    expect(initial.a.fallbackStrategy).toBe("round-robin");
  });

  it("applies fallback in bulk and resets only selected overrides on inheritance", () => {
    const next = patchComboStrategies(initial, ["a", "b"], { fallbackStrategy: "fallback" });
    expect(next.a.fallbackStrategy).toBe("fallback");
    expect(next.b.fallbackStrategy).toBe("fallback");
    expect(patchComboStrategies(next, ["b"], { fallbackStrategy: "inherit" })).toEqual({ a: next.a });
  });
});
