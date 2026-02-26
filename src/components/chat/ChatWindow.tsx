"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useSurveyStore } from "@/stores/surveyStore";
import { generateSessionId } from "@/lib/utils";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [chatSessionId, setChatSessionId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { sessionId, recommendationId } = useSurveyStore();

  const chatSessionRef = useRef(sessionId || generateSessionId());

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleSend = useCallback(
    async (text: string) => {
      const userMsg: Message = {
        id: `user-${Date.now()}`,
        role: "user",
        content: text,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsStreaming(true);

      const assistantId = `assistant-${Date.now()}`;

      try {
        const res = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chatSessionId,
            sessionId: chatSessionRef.current,
            message: text,
            recommendationId,
          }),
        });

        // Save chat session ID from response header
        const sessionHeader = res.headers.get("X-Chat-Session-Id");
        if (sessionHeader && !chatSessionId) {
          setChatSessionId(sessionHeader);
        }

        if (!res.ok) {
          throw new Error("채팅 응답 실패");
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error("스트림을 읽을 수 없습니다.");

        const decoder = new TextDecoder();
        let fullText = "";

        // Add empty assistant message
        setMessages((prev) => [
          ...prev,
          { id: assistantId, role: "assistant", content: "" },
        ]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          fullText += chunk;

          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: fullText } : m
            )
          );
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: assistantId,
            role: "assistant",
            content:
              "죄송해요, 응답을 생성하지 못했어요. 잠시 후 다시 시도해 주세요.",
          },
        ]);
      } finally {
        setIsStreaming(false);
      }
    },
    [chatSessionId, recommendationId]
  );

  return (
    <div className="flex h-[calc(100vh-3.5rem-3.5rem)] flex-col md:h-[calc(100vh-3.5rem)]">
      {/* Chat Header */}
      <div className="border-b bg-white px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <span className="text-sm font-bold text-primary">323</span>
          </div>
          <div>
            <p className="text-sm font-semibold">323 AI 코치</p>
            <p className="text-xs text-muted-foreground">
              이지은 코치의 AI 건강 상담
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4"
      >
        <div className="mx-auto max-w-lg space-y-4">
          {messages.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-3xl">👋</p>
              <p className="mt-3 text-sm font-medium">안녕하세요!</p>
              <p className="mt-1 text-xs text-muted-foreground">
                식단, 운동, 식욕 관리 등 궁금한 점을 자유롭게 물어보세요.
              </p>
            </div>
          )}

          {messages.map((msg) => (
            <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
          ))}

          {isStreaming && messages[messages.length - 1]?.role !== "assistant" && (
            <TypingIndicator />
          )}
        </div>
      </div>

      {/* Input */}
      <ChatInput onSend={handleSend} disabled={isStreaming} />
    </div>
  );
}
