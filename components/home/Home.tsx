"use client";

import { useEffect, useRef } from "react";
import TurnView from "@/components/chat/TurnView";
import Hero from "@/components/home/Hero";
import QuestionCard from "@/components/home/QuestionCard";
import QuestionForm from "@/components/home/QuestionForm";
import RepoStatus from "@/components/home/RepoStatus";
import { questionArr } from "@/data/questions";
import { useChatStore } from "@/store/useChatStore";
import { pickCurrent, useReposStore } from "@/store/useReposStore";

export default function Home() {
  const repos = useReposStore((s) => s.repos);
  const selectedSlug = useReposStore((s) => s.selectedSlug);
  const turns = useChatStore((s) => s.turns);
  const current = pickCurrent(repos, selectedSlug);
  const thread = turns.filter((t) => t.repo === current?.slug);
  const lastTurnState = thread.at(-1)?.state;
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (thread.length > 0)
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [thread.length, lastTurnState]);

  if (thread.length > 0) {
    return (
      <div className="flex min-h-dvh flex-col md:h-dvh">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <ul className="mx-auto w-full max-w-3xl space-y-8 p-4 lg:py-8">
            {thread.map((turn) => (
              <TurnView key={turn.id} turn={turn} />
            ))}
          </ul>
          <div ref={endRef} />
        </div>
        <div className="mx-auto w-full max-w-3xl space-y-2 p-4">
          <QuestionForm />
          <p className="text-center text-sm text-muted">
            AI answers can be wrong. Check the linked lines.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col gap-4 lg:h-dvh lg:items-center lg:justify-center">
      <main className="flex-1 flex flex-col w-full lg:flex-none lg:max-w-4xl">
        <Hero />
        <RepoStatus />

        <section className="lg:hidden flex-1 px-4 space-y-4">
          <p className="text-muted">TRY ASKING</p>
          <ul className="space-y-4">
            {questionArr.map((question) => (
              <QuestionCard key={question.question} question={question} />
            ))}
          </ul>
        </section>

        <div className="mt-auto space-y-2 lg:mt-0 lg:space-y-6 p-4 w-full">
          <QuestionForm />

          <ul className="hidden lg:grid lg:grid-cols-2 w-full gap-4">
            {questionArr.map((question) => (
              <QuestionCard key={question.question} question={question} />
            ))}
          </ul>

          <p className="text-sm text-center text-muted">
            AI answers can be wrong. Check the linked lines.
          </p>
        </div>
      </main>
    </div>
  );
}
