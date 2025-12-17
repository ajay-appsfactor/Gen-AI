export default function ChatMessage({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-xl px-4 py-2 text-sm whitespace-pre-wrap
${isUser ? "bg-blue-600 text-white" : "bg-muted text-foreground"}`}
      >
        {content}
      </div>
    </div>
  );
}
