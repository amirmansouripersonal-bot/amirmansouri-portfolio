"use client";

import { useState } from "react";

type Message = { id: string; name: string; email: string; body: string; at: string };

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [error, setError] = useState("");

  async function load() {
    const response = await fetch("/api/inbox/session");
    if (!response.ok) return;
    const data = (await response.json()) as { messages: Message[] };
    setMessages(data.messages);
  }

  async function login(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/inbox/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      setError("رمز نادرست است.");
      return;
    }
    setError("");
    await load();
  }

  return (
    <main className="page">
      <h1>پیام‌ها</h1>
      {messages ? (
        messages.length === 0 ? <p>هنوز پیامی نیست.</p> : (
          <ul className="timeline">
            {messages.map((message) => (
              <li key={message.id}>
                <h2>{message.name}</h2>
                <p className="muted">{message.email} · {message.at}</p>
                <p>{message.body}</p>
              </li>
            ))}
          </ul>
        )
      ) : (
        <form onSubmit={login}>
          <label>رمز<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          <button className="text-btn primary" type="submit">ورود</button>
          {error ? <p>{error}</p> : null}
        </form>
      )}
    </main>
  );
}
