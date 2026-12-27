import pkg from "../../../../package.json" with { type: "json" };

// Private builds do not consult a public npm package for updates.
export async function GET() {
  return Response.json({ currentVersion: pkg.version, latestVersion: null, hasUpdate: false });
}
