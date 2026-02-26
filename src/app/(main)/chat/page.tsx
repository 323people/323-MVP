import type { Metadata } from "next";
import ChatWindow from "@/components/chat/ChatWindow";

export const metadata: Metadata = {
  title: "AI 코치 채팅",
  description: "323 AI 코치와 1:1 건강 상담을 시작하세요.",
};

export default function ChatPage() {
  return <ChatWindow />;
}
