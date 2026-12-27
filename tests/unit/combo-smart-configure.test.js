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
  const { code } = transformSync(readFileSync(page, "utf8") + "\nexport { ComboCard };", {
    babelrc: false,
    configFile: false,
    presets: [[require("next/dist/compiled/babel/preset-react"), { runtime: "automatic" }]],
    plugins: [require("next/dist/compiled/babel/plugin-transform-modules-commonjs")],
  });
  const modules = {
    "@/shared/components": { Card: "section", Badge: "span", Select: () => null },
    "@/shared/constants/providers": { AI_PROVIDERS: {}, resolveProviderId: () => "example" },
    "@/i18n/runtime": { translate: (text) => text },
    "open-sse/providers/capabilities.js": { aggregateComboCapabilities: () => null },
  };
  const exports = {};
  const load = (id) => modules[id] ?? (["react", "react/jsx-runtime", "next/link"].includes(id) ? require(id) : {});
  new Function("require", "exports", code)(load, exports);
  return exports.ComboCard;
}

const ComboCard = loadComboCard();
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
