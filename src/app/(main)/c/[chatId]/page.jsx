"use client";

import ChatInput from "@/components/chat/ChatInput";
import { useEffect, useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { use } from "react";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";

export default function ChatPage({ params }) {
  const { chatId } = use(params);
  const chatContainerRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [autoScroll, setAutoScroll] = useState(true);
  const hasFetched = useRef(false);

  // ================= FETCH CHAT =================
  const fetchChat = async () => {
    try {
      const res = await fetch(`/api/chat/${chatId}/message`);
      if (!res.ok) return;

      const data = await res.json();
      console.log("data :", data);
      setMessages(data);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= SEND PROMPT =================
  const sendPrompt = async (prompt) => {
    // UI ke liye user message add
    const tempUser = {
      id: Date.now(),
      role: "user",
      content: prompt,
    };

    setMessages((prev) => [...prev, tempUser]);
    // await streamAssistantResponse(prompt);
  };

  // ================= STREAM ASSISTANT =================
  const streamAssistantResponse = async (prompt) => {
    try {
      const res = await fetch(`/api/chat/${chatId}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userPrompt: prompt }),
      });

      if (!res.body) throw new Error("No stream");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      const tempId = Date.now();
      setMessages((prev) => [
        ...prev,
        { id: tempId, role: "assistant", content: "" },
      ]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        assistantText += decoder.decode(value);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === tempId ? { ...m, content: assistantText } : m
          )
        );
      }
    } catch (err) {
      console.error("Streaming error:", err);
    }
  };

  // ================= AUTO SCROLL =================
  useEffect(() => {
    if (autoScroll && chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages, autoScroll]);

  const handleScroll = () => {
    if (!chatContainerRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;

    setAutoScroll(scrollHeight - scrollTop - clientHeight < 50);
  };

  // ================= INIT =================
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchChat();
    }
  }, []);

  // ================= UI =================
  return (
    <div
      className="flex-1 flex flex-col overflow-scroll"
      ref={chatContainerRef}
      onScroll={handleScroll}
    >
      <div className="flex-1 flex flex-col gap-2 m-auto w-3xl pb-[10rem]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`py-2 px-3 rounded-xl ${
              msg.role === "user"
                ? "max-w-xl self-end bg-neutral-100"
                : "self-start"
            }`}
          >
            <div className="prose break-words">
              <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                {msg.content}
              </ReactMarkdown>
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-0 bg-white flex flex-col items-center">
        <div className="w-3xl">
          <ChatInput sendPrompt={sendPrompt} />
        </div>
        <p className="mb-2 text-xs text-neutral-600">
          ChatGPT can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}
