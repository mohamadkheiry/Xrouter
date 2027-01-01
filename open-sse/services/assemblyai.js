import assemblyai from "../providers/registry/assemblyai.js";

// A read-only check avoids creating a transcription. Only the status is needed.
export async function probeAssemblyAIKey(apiKey, fetcher = fetch) {
  if (!apiKey) return { valid: false, error: "Missing API key" };
  try {
    const response = await fetcher(assemblyai.transport.validateUrl, {
      method: "GET",
      headers: { Authorization: apiKey },
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    await response.body?.cancel().catch(() => {});
    if (response.ok) return { valid: true, error: null };
    if (response.status === 401 || response.status === 403) {
      return { valid: false, error: "Invalid API key" };
    }
    return { valid: false, error: `Unable to verify API key (AssemblyAI returned ${response.status})` };
  } catch {
    return { valid: false, error: "Unable to reach AssemblyAI to verify API key" };
  }
}
