import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

import { XSEE_ASSISTANT_PROMPT } from "@/lib/xseeAssistant";

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Chat not configured" }, { status: 503 });
  }

  let body: { messages?: { role: string; content: string }[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = body?.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { error: "messages array required" },
      { status: 400 },
    );
  }

  if (
    messages.length > 30 ||
    messages.some(
      (message) =>
        !message ||
        !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string" ||
        !message.content.trim() ||
        message.content.length > 6000,
    )
  ) {
    return NextResponse.json(
      { error: "Invalid chat messages" },
      { status: 400 },
    );
  }

  const anthropic = new Anthropic({ apiKey });

  let eventStream;
  try {
    eventStream = await anthropic.messages.create({
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
      max_tokens: 600,
      system: XSEE_ASSISTANT_PROMPT,
      messages: messages.map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: typeof m.content === "string" ? m.content : String(m.content),
      })),
      stream: true,
    });
  } catch (error) {
    console.error(
      "Chat provider connection failed:",
      error instanceof Anthropic.APIError ? error.status : "unknown",
    );
    return NextResponse.json(
      {
        error:
          "The assistant is temporarily unavailable. Please try again or contact sales@xsee.io.",
      },
      { status: 503 },
    );
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of eventStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta?.type === "text_delta" &&
            typeof (event.delta as { text?: string }).text === "string"
          ) {
            const text = (event.delta as { text: string }).text;
            controller.enqueue(new TextEncoder().encode(text));
          }
        }
        controller.close();
      } catch (err) {
        console.error("Chat stream error:", err);
        controller.error(err);
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
