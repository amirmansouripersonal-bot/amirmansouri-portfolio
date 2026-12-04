import { addMessage } from "@/lib/inbox";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: string; email?: string; body?: string } | null;
  if (!body) return Response.json({ ok: false }, { status: 400 });
  const saved = addMessage({ name: String(body.name ?? ""), email: String(body.email ?? ""), body: String(body.body ?? "") });
  if (!saved) return Response.json({ ok: false }, { status: 400 });
  return Response.json({ ok: true });
}
