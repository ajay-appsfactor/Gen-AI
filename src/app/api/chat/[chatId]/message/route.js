import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";

// global memory (dev only)
global.chats = global.chats || new Map();

export async function GET(_, { params }) {
  const { chatId } = await params;

  const messages = global.chats.get(chatId) || [];

  return NextResponse.json(messages);
}

export async function POST(req, { params }) {
  const { chatId } = await params;
  const { userPrompt } = await req.json();

  if (!userPrompt) {
    return NextResponse.json(
      { error: "Prompt required" },
      { status: 400 }
    );
  }

  const messages = global.chats.get(chatId) || [];

  // save user message
  const userMsg = {
    id: Date.now(),
    role: "user",
    content: userPrompt,
  };

  messages.push(userMsg);
  global.chats.set(chatId, messages);

  // GROQ STREAMING
  const stream = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: messages.map(m => ({
      role: m.role,
      content: m.content,
    })),
    stream: true,
  });

  const encoder = new TextEncoder();

  return new Response(
    new ReadableStream({
      async start(controller) {
        let assistantContent = "";

        for await (const chunk of stream) {
          const token =
            chunk.choices[0]?.delta?.content || "";
          assistantContent += token;
          controller.enqueue(encoder.encode(token));
        }

        // save assistant message after stream ends
        messages.push({
          id: Date.now(),
          role: "assistant",
          content: assistantContent,
        });

        global.chats.set(chatId, messages);
        controller.close();
      },
    }),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    }
  );
}
