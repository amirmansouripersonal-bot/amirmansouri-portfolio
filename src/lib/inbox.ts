import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export type InboxMessage = {
  id: string;
  name: string;
  email: string;
  body: string;
  at: string;
};

const file = path.join(process.cwd(), "data", "messages.json");

function secret() {
  return process.env.INBOX_PASSWORD ?? "changeme";
}

export function inboxToken() {
  return createHash("sha256").update(secret()).digest("hex");
}

export function passwordOk(password: string) {
  const given = Buffer.from(password);
  const expected = Buffer.from(secret());
  if (given.length !== expected.length) return false;
  return timingSafeEqual(given, expected);
}

export function readMessages(): InboxMessage[] {
  try {
    const parsed = JSON.parse(readFileSync(file, "utf8")) as InboxMessage[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addMessage(input: { name: string; email: string; body: string }) {
  const name = input.name.trim();
  const email = input.email.trim();
  const body = input.body.trim();
  if (name.length < 1 || name.length > 80) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return null;
  if (body.length < 1 || body.length > 2000) return null;
  const next: InboxMessage = { id: randomUUID(), name, email, body, at: new Date().toISOString() };
  const all = readMessages();
  all.push(next);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(all, null, 2));
  return next;
}
