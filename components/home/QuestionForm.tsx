"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useChatStore } from "@/store/useChatStore";
import { pickCurrent, useReposStore } from "@/store/useReposStore";

export default function QuestionForm() {
  const [question, setQuestion] = useState("");
  const repos = useReposStore((s) => s.repos);
  const selectedSlug = useReposStore((s) => s.selectedSlug);
  const current = pickCurrent(repos, selectedSlug);
  const ready = current?.status === "ready";
  const ask = useChatStore((s) => s.ask);

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!current || !ready || !question.trim()) return;
    ask(question, current.slug);
    setQuestion("");
  };

  return (
    <form
      className="flex gap-2 bg-panel ring-2 ring-line focus-within:ring-amber rounded-2xl p-3 w-full"
      onSubmit={onSubmit}
    >
      <label htmlFor="question" className="sr-only">
        Your question
      </label>
      <input
        id="question"
        name="question"
        type="text"
        placeholder={
          ready ? "Ask about this repo" : "Choose a ready repository first"
        }
        disabled={!ready}
        maxLength={500}
        autoComplete="off"
        className="flex-1 min-w-0 text-lg outline-none border-none"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button
        type="submit"
        disabled={!ready || !question.trim()}
        className="bg-amber text-amber-ink font-semibold p-3 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ArrowRight />
      </button>
    </form>
  );
}
