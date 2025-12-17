"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import ChatInput from "@/components/chat/ChatInput";
import { useState } from "react";
export default function MainPage() {
  const router = useRouter();
  const [messages, setMessages] = useState([]);

  // const checkTokens = async() => {
  //     const data = await axios.get("/api/chat/limit");
  //     console.log(data);
  // }

  const sendPrompt = async (prompt) => {
    try {
      const res = await axios.post("/api/chat", {
        prompt,
      });

      setMessages((prev) => [
        ...prev,
        { role: "user", content: prompt },
        { role: "assistant", content: res.data.response },
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col min-h-[40vh] justify-end items-center">
      <h1 className="text-2xl">What are you working on ?</h1>
      <div className="w-full max-w-2xl mb-6 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl ${
              msg.role === "user"
                ? "bg-blue-100 self-end"
                : "bg-gray-100 self-start"
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      <div className="w-2xl mt-6">
        <ChatInput sendPrompt={sendPrompt} />
      </div>
    </div>
  );
}




// "use client";

// import { ArrowUp, AudioLinesIcon, MicIcon, Plus } from "lucide-react";
// import { Input } from "../ui/input";
// import { useState } from "react";
// import clsx from "clsx";

// export default function ChatInput({ sendPrompt }) {
//   const [promptInput, setPromptInput] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault(); 
//     if (!promptInput.trim()) return;

//     sendPrompt(promptInput);
//     setPromptInput("");     
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div className="flex border border-gray-200 p-2 w-[100%] items-center rounded-4xl shadow bg-white">
//         <Plus className="ml-2" strokeWidth={1} />

//         <Input
//           className="border-0 shadow-none outline-0 focus-visible:ring-0"
//           type="text"
//           placeholder="Ask anything"
//           value={promptInput}
//           onChange={(e) => setPromptInput(e.target.value)}
//         />

//         <div className="mr-2 cursor-pointer">
//           <MicIcon height={20} width={20} className="text-gray-700" strokeWidth={1.5} />
//         </div>

//         <div
//           className={clsx(
//             "flex p-2 rounded-[100%] cursor-pointer",
//             {
//               "bg-black": promptInput.length > 0,
//               "bg-gray-200 hover:bg-gray-100": promptInput.length === 0,
//             }
//           )}
//         >
//           {promptInput.length > 0 ? (
//             <button type="submit">
//               <ArrowUp height={20} width={20} className="text-white" />
//             </button>
//           ) : (
//             <AudioLinesIcon height={20} width={20} className="text-gray-700" strokeWidth={1.5} />
//           )}
//         </div>
//       </div>
//     </form>
//   );
// }
