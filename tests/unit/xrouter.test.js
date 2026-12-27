import { describe, expect, it, vi, afterEach } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { endpoints, buildTemplate } from "../../src/app/(dashboard)/dashboard/xrouter/endpoints";
import { getPreferredLocale } from "../../src/i18n/preference";
import { GET as version } from "../../src/app/api/version/route";
import { POST as update } from "../../src/app/api/version/update/route";
import { POST as shutdown } from "../../src/app/api/version/shutdown/route";
import { SKILLS, getSkillRawUrl } from "../../src/shared/constants/skills";

const root = new URL("../../", import.meta.url);

describe("Xrouter private edition", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses a separate language preference with Persian as the initial locale", () => {
    vi.stubGlobal("document", { cookie: "locale=en" });
    vi.stubGlobal("window", { localStorage: { getItem: () => null } });
    expect(getPreferredLocale()).toBe("fa");
    document.cookie = "xrouter_locale=fr";
    expect(getPreferredLocale()).toBe("fr");
  });

  it("never offers or performs registry updates or bulk shutdown", async () => {
    expect(await (await version()).json()).toMatchObject({ hasUpdate: false, latestVersion: null });
    expect((await update()).status).toBe(403);
    expect((await shutdown()).status).toBe(403);
  });

  it("serves the local skill documents", () => {
    for (const { id } of SKILLS) {
      expect(getSkillRawUrl(id)).toMatch(/^\/skills\/xrouter/);
      expect(existsSync(new URL("public" + getSkillRawUrl(id), root))).toBe(true);
    }
  });

  it("pairs every HTTP template with a local route and valid JSON", () => {
    expect(new Set(endpoints.map(e => e.path)).size).toBe(endpoints.length);
    for (const endpoint of endpoints.filter(e => e.method !== "WS")) {
      const file = endpoint.path.startsWith("/v1beta/models/")
        ? "/v1beta/models/[...path]" : endpoint.path;
      const source = readFileSync(new URL("src/app/api" + file + "/route.js", root), "utf8");
      expect(source).toContain(endpoint.method);
      const { url, sample } = buildTemplate(endpoint, "https://gateway.test");
      expect(url).toBe("https://gateway.test" + endpoint.path);
      expect(sample).toContain("$XROUTER_API_KEY");
      if (endpoint.body) expect(JSON.parse(sample.split("--data '")[1].split("'")[0])).toEqual(endpoint.body);
    }
  });

  it("switches WebSocket examples to TLS for HTTPS dashboards", () => {
    const sockets = endpoints.filter(e => e.method === "WS");
    expect(sockets).toHaveLength(2);
    for (const endpoint of sockets) {
      expect(buildTemplate(endpoint, "https://gateway.test").url).toBe("wss://gateway.test" + endpoint.path);
      expect(buildTemplate(endpoint, "http://localhost:21128").url).toBe("ws://localhost:21128" + endpoint.path);
    }
  });
});
