import { create } from "zustand";
import { ApiError, askQuestion } from "@/lib/api";
import type { Turn } from "@/types/chat";

type ChatStore = {
  turns: Turn[];
  ask: (question: string, repo: string) => Promise<void>;
  retry: (id: number) => Promise<void>;
  clear: () => void;
};

let nextId = 1;

const patch = (id: number, change: Partial<Turn>) => (s: ChatStore) => ({
  turns: s.turns.map((t) => (t.id === id ? { ...t, ...change } : t)),
});

export const useChatStore = create<ChatStore>((set, get) => {
  async function run(id: number, question: string, repo: string) {
    set(patch(id, { state: "loading", error: undefined }));
    try {
      const result = await askQuestion(question, repo);
      set(patch(id, { state: "done", result }));
    } catch (err) {
      const error = err instanceof ApiError ? err.message : "Something went wrong. Please try again.";
      set(patch(id, { state: "error", error }));
    }
  }

  return {
    turns: [],
    ask: async (question, repo) => {
      const text = question.trim();
      if (!text) return;
      const id = nextId++;
      set((s) => ({ turns: [...s.turns, { id, repo, question: text, state: "loading" }] }));
      await run(id, text, repo);
    },
    retry: async (id) => {
      const turn = get().turns.find((t) => t.id === id);
      if (turn) await run(id, turn.question, turn.repo);
    },
    clear: () => set({ turns: [] }),
  };
});
