import { create } from "zustand";

type ChatRole = "user" | "assistant" | "system";

interface ChatMessageItem {
  id: string;
  role: ChatRole;
  content: string;
  isStreaming?: boolean;
  productRecommendation?: {
    productId: string;
    productName: string;
    productPrice: number | null;
    productDescription: string | null;
  } | null;
  createdAt: string;
}

interface ChatState {
  messages: ChatMessageItem[];
  isLoading: boolean;
  chatSessionId: string | null;
  sessionId: string;

  addMessage: (message: ChatMessageItem) => void;
  updateLastMessage: (content: string) => void;
  setLoading: (loading: boolean) => void;
  setChatSessionId: (id: string) => void;
  setSessionId: (id: string) => void;
  reset: () => void;
}

export const useChatStore = create<ChatState>()((set) => ({
  messages: [],
  isLoading: false,
  chatSessionId: null,
  sessionId: "",

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  updateLastMessage: (content) =>
    set((state) => ({
      messages: state.messages.map((msg, i) =>
        i === state.messages.length - 1
          ? { ...msg, content, isStreaming: false }
          : msg
      ),
    })),

  setLoading: (loading) => set({ isLoading: loading }),
  setChatSessionId: (id) => set({ chatSessionId: id }),
  setSessionId: (id) => set({ sessionId: id }),

  reset: () =>
    set({
      messages: [],
      isLoading: false,
      chatSessionId: null,
      sessionId: "",
    }),
}));
