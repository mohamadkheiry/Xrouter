import nvidia from "../providers/registry/nvidia.js";

const prefix = `${nvidia.id}/`;
const bareIds = new Set(nvidia.models.map(m => m.id).filter(id => !id.includes("/")));

// The routing alias doubles as NIM's vendor namespace. Other vendors already
// include a slash, and some registered models (e.g. TTS) really are bare.
export function resolveNimModelId(provider, id) {
  if (provider !== nvidia.id || !id || typeof id !== "string" || id.includes("/") || bareIds.has(id)) return id;
  return prefix + id;
}

export function compactNimModelId(provider, id) {
  return provider === nvidia.id && id.startsWith(prefix) ? id.slice(prefix.length) : id;
}
