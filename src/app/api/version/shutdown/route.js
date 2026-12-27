export async function POST() {
  return Response.json({ success: false, message: "Manage Xrouter from its local project directory." }, { status: 403 });
}
