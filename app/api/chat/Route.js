import { NextResponse } from "next/server";

// POST /api/chat
//
// Frontend (AIChat.jsx) { messages: [{ role, text }, ...] } shaklida yuboradi.
// Bu yerda Claude API kutgan { role, content } formatiga o'giramiz va
// javobni { reply: "..." } shaklida qaytaramiz.

const SYSTEM_PROMPT = `Sen DevBit platformasining AI yordamchisisan. Foydalanuvchilarga
HTML va CSS bo'yicha darslar mavzusida yordam berasan. Javoblaring qisqa, aniq va
o'zbek tilida bo'lsin. Agar savol kurs mavzusiga aloqasi bo'lmasa, buni muloyimlik
bilan aytib, kurs mavzulariga qaytishga taklif qil.`;

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "messages_required" }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.error("ANTHROPIC_API_KEY .env faylida topilmadi");
      return NextResponse.json({ error: "server_misconfigured" }, { status: 500 });
    }

    // { role, text } -> Claude kutadigan { role, content }
    const claudeMessages = messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({
        role: m.role,
        content: m.text ?? m.content ?? "",
      }));

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: claudeMessages,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Claude API xatosi:", res.status, errText);
      return NextResponse.json({ error: "upstream_failed" }, { status: 502 });
    }

    const data = await res.json();

    const reply = data?.content
      ?.filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n")
      .trim();

    if (!reply) {
      return NextResponse.json({ error: "empty_reply" }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("/api/chat xatosi:", err);
    return NextResponse.json({ error: "internal_error" }, { status: 500 });
  }
}