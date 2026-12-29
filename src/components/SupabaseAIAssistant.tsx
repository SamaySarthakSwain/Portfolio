"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/samay";

interface ChatMessage {
  role: "assistant" | "user";
  content: string;
}

interface SupabaseAIAssistantProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

const SUGGESTED_PROMPTS = [
  "Explain AURICARD (Ear-to-Heart)",
  "Summarize hackathon wins",
  "What is his hardware & AI stack?",
];

export const SupabaseAIAssistant: React.FC<SupabaseAIAssistantProps> = ({
  isOpen,
  onToggle,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Samay's AI research assistant. Ask me about AURICARD, his Odisha AI Hackathon 1st Place win, IIT Bhubaneswar TechZephyr 4.0, or his embedded & full-stack work.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isOpen]);

  const sendMessage = async (textOverride?: string) => {
    const content = (textOverride ?? input).trim();
    if (!content || loading) return;

    const userMsg: ChatMessage = { role: "user", content };
    if (!textOverride) setInput("");
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    let streamed = "";
    try {
      const res = await fetch(PROFILE.supabaseChatEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${PROFILE.supabaseAnonKey}`,
        },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Assistant endpoint unavailable");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nlIdx: number;
        while ((nlIdx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, nlIdx);
          buffer = buffer.slice(nlIdx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") break;
          try {
            const delta = JSON.parse(payload)?.choices?.[0]?.delta?.content;
            if (delta) {
              streamed += delta;
              setMessages((prev) => {
                const next = [...prev];
                next[next.length - 1] = { role: "assistant", content: streamed };
                return next;
              });
            }
          } catch {
            // Ignore partial JSON frames
          }
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Couldn't reach the live Supabase chat stream right now — you can explore every project, sensor spec, and certificate directly on this page or email samaysarthakswain@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[min(380px,calc(100vw-2.5rem))] border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[6px_8px_0px_rgba(17,17,20,0.14)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[var(--ink-primary)] text-[#F5F3EE]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF8D5C]" />
                <div>
                  <div className="font-mono text-xs font-semibold">SAMAY AI ASSISTANT</div>
                  <div className="font-mono text-[10px] text-neutral-400">
                    Live Supabase SSE Stream
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close AI Assistant"
                className="p-1 text-neutral-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-[var(--bg-paper-elevated)]">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-xs leading-relaxed border ${
                      m.role === "user"
                        ? "bg-[var(--ink-primary)] text-white border-[var(--ink-primary)]"
                        : "bg-white text-[var(--ink-primary)] border-[var(--border-hairline)]"
                    }`}
                  >
                    {m.content || (loading && i === messages.length - 1 ? "Thinking..." : "")}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 border-t border-[var(--border-hairline)] bg-white flex flex-wrap gap-1.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                  className="px-2 py-1 border border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--accent-signal)] text-[10px] font-mono text-[var(--ink-secondary)] hover:text-[var(--accent-signal)] transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center border-t border-[var(--border-hairline)] bg-white"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Samay..."
                className="flex-1 px-3.5 py-2.5 text-xs text-[var(--ink-primary)] bg-transparent focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="px-3.5 py-2.5 bg-[var(--accent-signal)] text-white hover:bg-[var(--accent-signal-hover)] disabled:opacity-40 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        aria-label={isOpen ? "Hide AI assistant" : "Ask AI assistant"}
        className="ml-auto inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-none border border-[var(--border-ink)] bg-[var(--bg-surface)]/95 backdrop-blur-sm hover:bg-[var(--ink-primary)] hover:text-white text-[var(--ink-primary)] font-mono text-[11px] sm:text-xs font-semibold shadow-[3px_4px_0px_rgba(17,17,20,0.14)] transition-colors"
      >
        <Bot className="w-4 h-4 text-[var(--accent-signal)]" />
        <span className="hidden sm:inline">{isOpen ? "HIDE AI" : "ASK AI"}</span>
        <span className="sm:hidden">{isOpen ? "HIDE" : "AI"}</span>
      </button>
    </div>
  );
};
