"use client";

import { useChatStore } from "@/store/useChatStore";
import { pickCurrent, useReposStore } from "@/store/useReposStore";
import { Question } from "@/types/questions";
import { ChevronRight } from "lucide-react";

type Props = {
  question: Question;
};

export default function QuestionCard({ question }: Props) {
  const ask = useChatStore((s) => s.ask);
  const repos = useReposStore((s) => s.repos);
  const selectedSlug = useReposStore((s) => s.selectedSlug);
  const current = pickCurrent(repos, selectedSlug);
  const ready = current?.status === "ready";

  return (
    <li className="bg-panel text-lg ring ring-line rounded-lg">
      <button
        type="button"
        disabled={!ready}
        onClick={() => current && ask(question.question, current.slug)}
        className="flex w-full cursor-pointer items-center justify-between p-4 text-left disabled:cursor-not-allowed disabled:opacity-60"
      >
      <span>
        <span className="block">{question.question}</span>
        <span className="hidden lg:block text-sm text-muted">
          {question.category}
        </span>
      </span>
      <span className="lg:hidden text-muted">
        <ChevronRight />
      </span>
      </button>
    </li>
  );
}
