"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import ChatInput from "@/components/chat/ChatInput";
// import { useState } from "react";
export default function MainPage() {
  const router = useRouter();
//   const [messages, setMessages] = useState([]);


  const sendPrompt = async (prompt) => {
    try {
      const res = await axios.post("/api/chat", {
        prompt,
      });

     // API se chatId milega
      router.push(`/c/${res.data.chatId}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col min-h-[40vh] justify-end items-center">
      <h1 className="text-2xl">What are you working on ?</h1>

      <div className="w-2xl mt-6">
        <ChatInput sendPrompt={sendPrompt} />
      </div>
    </div>
  );
}
