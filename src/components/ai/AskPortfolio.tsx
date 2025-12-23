"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Card } from "@/components/ui/Card";

type Msg = {
  role: "user" | "assistant";
  content: string;
  citations?: { slug: string; section: string }[];
};

const suggestions = [
  "What problem does the AI Job Email Scanner solve?",
  "Explain the system design of your AI automation project.",
  "Which project best demonstrates integration + automation?",
  "What would you improve next in your AI project?",
];

export function AskPortfolio() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hey — ask me about my projects (AI Job Email Scanner, Job Tracker, Beach Bums). I’ll answer based on my case studies and show sources.",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const canSend = useMemo(() => {
    return input.trim().length > 0 && !isLoading;
  }, [input, isLoading]);

  // Auto-scroll when messages change or loading state changes (typing bubble)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  // Keyboard shortcuts: Cmd/Ctrl+K to focus, Esc to clear
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isK = e.key.toLowerCase() === "k";
      const isMetaOrCtrl = e.metaKey || e.ctrlKey;

      if (isMetaOrCtrl && isK) {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }

      if (e.key === "Escape") {
        setInput("");
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const send = async (text?: string) => {
    if (isLoading) return;

    const q = (text ?? input).trim();
    if (!q) {
      inputRef.current?.focus();
      return;
    }

    setMessages((m) => [...m, { role: "user", content: q }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content: data?.error ?? "Something went wrong.",
          },
        ]);
        return;
      }

      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: data.answer ?? "No answer returned.",
          citations: Array.isArray(data.citations) ? data.citations : [],
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Network error. Try again." },
      ]);
    } finally {
      setIsLoading(false);
      // Auto-focus after request finishes
      // (small delay helps when the DOM updates)
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  return (
    <div className="space-y-4">
      {/* Suggestions */}
      <div className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => void send(s)}
            disabled={isLoading}
            className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Chat */}
      <Card className="overflow-hidden p-0">
        <div className="max-h-[420px] space-y-3 overflow-auto p-4">
          {messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={idx}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    isUser
                      ? "bg-slate-900 text-white"
                      : "bg-slate-50 text-slate-800"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  {!isUser && msg.citations?.length ? (
                    <div className="mt-2 text-xs text-slate-500">
                      Sources:{" "}
                      {msg.citations.map((c, i) => (
                        <span key={`${c.slug}-${c.section}`}>
                          {i > 0 ? " • " : ""}
                          {c.slug} — {c.section}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {isLoading ? (
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-600">
                typing…
              </div>
            </div>
          ) : null}

          {/* Scroll anchor */}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-black/5 p-3">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void send();
              }}
              placeholder="Ask a question… (Ctrl/Cmd + K)"
              disabled={isLoading}
              className="h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm outline-none focus:border-slate-300 disabled:opacity-60"
            />

            <button
              type="button"
              onClick={() => void send()}
              disabled={!canSend}
              className="h-10 rounded-xl bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Sending…" : "Send"}
            </button>
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Tip: Press <span className="font-medium">Ctrl/Cmd + K</span> to
            focus the input, <span className="font-medium">Esc</span> to clear.
          </p>
        </div>
      </Card>
    </div>
  );
}
