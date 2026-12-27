import { AI_PROVIDERS, ALIAS_TO_ID, FREE_PROVIDERS } from "@/shared/constants/providers";

// Registered IDs take precedence over aliases. Custom node names come from
// the provider-node catalog, never from an individual account's display name.
function providerId(value) {
  if (typeof value !== "string") return "";
  const id = value.trim().toLowerCase();
  if (Object.hasOwn(AI_PROVIDERS, id)) return id;
  return Object.hasOwn(ALIAS_TO_ID, id) ? ALIAS_TO_ID[id] : id;
}

export function connectedProviders(connections, nodes) {
  const names = new Map(nodes.map(node => [providerId(node.id), node.name]));
  const providers = new Map();
  function add(value) {
    const id = providerId(value);
    if (!id || providers.has(id) || AI_PROVIDERS[id]?.hidden) return;
    providers.set(id, { provider: id, nodeName: names.get(id) });
  }
  for (const connection of connections) {
    if (connection.isActive !== false) add(connection.provider);
  }
  for (const provider of Object.values(FREE_PROVIDERS)) {
    if (provider.noAuth && !provider.hidden) add(provider.id);
  }
  return [...providers.values()];
}

export function parseActivity(value) {
  if (!value?.counts || typeof value.counts !== "object" || Array.isArray(value.counts) ||
      !Array.isArray(value.errors) || !value.errors.every(id => typeof id === "string")) return null;
  const counts = new Map();
  for (const [raw, count] of Object.entries(value.counts)) {
    const id = providerId(raw);
    if (!id || !Number.isSafeInteger(count) || count < 1) return null;
    counts.set(id, (counts.get(id) || 0) + count);
  }
  return { counts, errors: new Set(value.errors.map(providerId).filter(Boolean)) };
}

// Keep a brief visual trace of fast calls without counting completed calls as live.
export function watchProviderActivity(source, onChange) {
  const flashes = new Map();
  let flashTimer, staleTimer;
  let previous;
  const disconnect = () => {
    clearTimeout(staleTimer);
    clearTimeout(flashTimer);
    flashes.clear();
    previous = undefined;
    onChange(null);
  };
  function receive(event) {
    let next;
    try {
      next = parseActivity(JSON.parse(event.data));
    } catch { return; }
    if (!next) return;
    // The stream also sends a fresh snapshot every 25 seconds.
    clearTimeout(staleTimer);
    staleTimer = setTimeout(disconnect, 60000);
    if (event.data === previous) return;
    previous = event.data;
    const now = performance.now();
    for (const id of next.counts.keys()) {
      if (!flashes.has(id)) flashes.set(id, now + 180);
    }
    const render = () => {
      clearTimeout(flashTimer);
      const pulse = new Set();
      const time = performance.now();
      let earliest = Infinity;
      for (const [id, until] of flashes) {
        if (next.counts.has(id)) continue;
        if (until <= time || next.errors.has(id)) flashes.delete(id);
        else {
          pulse.add(id);
          earliest = Math.min(earliest, until);
        }
      }
      onChange({ ...next, pulse });
      if (pulse.size) flashTimer = setTimeout(render, Math.ceil(earliest - time));
    };
    render();
  }
  source.addEventListener("provider-activity", receive);
  source.addEventListener("error", disconnect);
  return () => {
    clearTimeout(staleTimer);
    clearTimeout(flashTimer);
    source.removeEventListener("provider-activity", receive);
    source.removeEventListener("error", disconnect);
  };
}

export function topologyProviders(providers, activity) {
  const all = new Map(providers.map(p => [p.provider, p]));
  if (activity) {
    // The connection list can be incomplete, or a request can arrive before it.
    for (const id of [...activity.counts.keys(), ...activity.errors, ...activity.pulse]) {
      if (!all.has(id)) all.set(id, { provider: id });
    }
  }
  return [...all.values()];
}
