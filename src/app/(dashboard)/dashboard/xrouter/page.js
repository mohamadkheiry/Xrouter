"use client";

import { useState, useSyncExternalStore } from "react";
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";
import { endpoints, buildTemplate } from "./endpoints";

const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const localOrigin = () => "http://127.0.0.1:21128";

export default function ExplorerPage() {
  const origin = useSyncExternalStore(subscribe, browserOrigin, localOrigin);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(endpoints[0]);
  const { copied, copy } = useCopyToClipboard();
  const matches = endpoints.filter(({ label, method, path }) =>
    [label, method, path].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const current = matches.includes(selected) ? selected : matches[0];
  const template = current && buildTemplate(current, origin);

  return (
    <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <section className="lg-pane min-w-0 rounded-2xl p-3">
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
          aria-label="Search endpoints" placeholder="Search endpoints"
          className="w-full rounded-xl bg-surface-2 px-4 py-3 mb-3 text-sm text-text-main outline-primary" />
        <div className="flex flex-col gap-1 overflow-y-auto max-h-48 lg:max-h-[65vh]">
          {matches.map(item => (
            <button type="button" key={item.path} onClick={() => setSelected(item)}
              aria-pressed={current === item}
              className={"flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors " +
                (current === item ? "bg-primary text-white" : "text-text-main hover:bg-surface-2")}>
              <span>{item.label}</span>
              <span data-i18n-skip className="font-mono text-xs opacity-80">{item.method}</span>
            </button>
          ))}
          {!matches.length && <p className="p-3 text-sm text-text-muted">No matching endpoints</p>}
        </div>
      </section>
      {current && (
        <section className="lg-pane min-w-0 self-start rounded-2xl p-4 sm:p-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="bg-primary/10 text-primary rounded-lg px-2.5 py-1 font-mono text-xs" data-i18n-skip>{current.method}</span>
            <h2 className="text-xl font-semibold text-text-main">{current.label}</h2>
          </div>
          <div className="flex items-center gap-2 bg-surface-2 rounded-xl p-3">
            <code dir="ltr" className="min-w-0 flex-1 break-all text-left text-sm text-text-main">{template.url}</code>
            <button type="button" className="text-primary text-sm font-medium px-2" onClick={() => copy(template.url, current.path)}>
              {copied === current.path ? "URL copied" : "Copy URL"}
            </button>
          </div>
          <div className="overflow-hidden rounded-xl bg-[#0c1929] text-slate-100">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 py-3 px-4">
              <span className="text-xs font-mono" data-i18n-skip>{current.method === "WS" ? "Node.js · ws" : "Bash · curl"}</span>
              <button type="button" className="text-sm text-teal-300" onClick={() => copy(template.sample, "code" + current.path)}>
                {copied === "code" + current.path ? "Example copied" : "Copy example"}
              </button>
            </div>
            <pre dir="ltr" className="overflow-auto whitespace-pre-wrap [overflow-wrap:anywhere] p-4 text-left text-[13px] leading-6"><code>{template.sample}</code></pre>
          </div>
          <p className="text-sm leading-6 text-text-muted">Set XROUTER_API_KEY and replace placeholders before running the example.</p>
        </section>
      )}
    </div>
  );
}
