import React, { useState, useRef } from "react";
import ChatWindow from "@/components/ChatWindow";
import useChatbotMatch from "@/hooks/useChatbotMatch";
import { FAQS } from "@/data/gitData";

const SUGGESTIONS = [
  "How do I clone a repository?",
  "Undo my last commit",
  "Create a new branch",
  "Push my code to GitHub",
];

let msgId = 0;

export const Chatbot = () => {
  const match = useChatbotMatch(FAQS);
  const idRef = useRef(0);

  const [messages, setMessages] = useState([
    {
      id: ++msgId,
      role: "bot",
      text: "Hi! I'm your Git assistant. Ask me a common Git question — like how to clone a repo, create a branch, or undo a commit.",
    },
  ]);
  const [input, setInput] = useState("");

  const pushMessage = (role, text) => {
    idRef.current += 1;
    setMessages((m) => [...m, { id: `${role}-${idRef.current}-${Date.now()}`, role, text }]);
  };

  const handleSend = (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text) return;
    pushMessage("user", text);
    setInput("");
    // rule-based match (no AI)
    const result = match(text);
    setTimeout(() => pushMessage("bot", result.answer), 350);
  };

  return (
    <div className="page container" data-testid="chatbot-page">
      <div className="page-head">
        <span className="eyebrow">Git Chatbot</span>
        <h1 style={{ marginTop: 16 }}>Ask a quick Git question</h1>
        <p>
          A simple rule-based assistant (no AI) that matches your question to
          common Git answers using keyword matching.
        </p>
      </div>

      <div className="chat-layout">
        <ChatWindow
          messages={messages}
          input={input}
          onInputChange={setInput}
          onSend={() => handleSend()}
          suggestions={messages.length <= 1 ? SUGGESTIONS : []}
          onSuggestion={(s) => handleSend(s)}
        />

        <aside className="side-panel" data-testid="chat-side-panel">
          <h4>Try asking about…</h4>
          <p className="hint">
            Tap a topic to autofill the chat. The assistant works fully offline
            on local FAQ data.
          </p>
          {SUGGESTIONS.map((s) => (
            <div
              key={s}
              className="history-item"
              style={{ cursor: "pointer" }}
              onClick={() => handleSend(s)}
              data-testid={`side-suggestion-${s.slice(0, 10).replace(/\s+/g, "-")}`}
            >
              <span>{s}</span>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
};

export default Chatbot;
