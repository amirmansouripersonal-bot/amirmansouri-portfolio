import { cookies } from "next/headers";
import { inboxToken, passwordOk, readMessages } from "@/lib/inbox";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { password?: string } | null;
  if (!body || !passwordOk(String(body.password ?? ""))) return Response.json({ ok: false }, { status: 401 });
  const jar = await cookies();
  jar.set("inbox_auth", inboxToken(), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  return Response.json({ ok: true });
}

export async function GET() {
  const jar = await cookies();
  if (jar.get("inbox_auth")?.value !== inboxToken()) return Response.json({ ok: false }, { status: 401 });
  return Response.json({ ok: true, messages: readMessages() });
}
