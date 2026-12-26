"use client";

import { AlertTriangle } from "lucide-react";
import { useChatStore } from "@/store/useChatStore";
import type { Turn } from "@/types/chat";
import AnswerText from "./AnswerText";
import SourceCard from "./SourceCard";

const label = "text-[11px] font-semibold tracking-[0.09em]";

function Answer({ turn }: { turn: Turn }) {
  const retry = useChatStore((s) => s.retry);
  const { state, result } = turn;

  if (state === "loading") {
    return (
      <div
        className="space-y-4 rounded-2xl bg-panel p-6 ring ring-line"
        aria-live="polite"
      >
        <div className="space-y-2.5 animate-pulse motion-reduce:animate-none">
          <div className="h-3 w-full rounded-md bg-line-strong" />
          <div className="h-3 w-[86%] rounded-md bg-line-strong" />
          <div className="h-3 w-[64%] rounded-md bg-line-strong" />
        </div>
        <p className="text-muted">
          Looking through the code. It can take up to a minute.
        </p>
      </div>
    );
  }

  if (state === "error" || !result) {
    return (
      <div
        role="alert"
        className="space-y-3 rounded-2xl bg-amber-soft p-6 ring ring-amber-line"
      >
        <p className={`${label} flex items-center gap-2 text-amber`}>
          <AlertTriangle size={14} /> SOMETHING WENT WRONG
        </p>
        <p>{turn.error}</p>
        <button
          onClick={() => retry(turn.id)}
          className="cursor-pointer rounded-lg bg-amber px-4 py-2 font-semibold text-amber-ink"
        >
          Try again
        </button>
      </div>
    );
  }

  if (result.status === "ok") {
    return (
      <div className="space-y-4 rounded-2xl bg-panel p-6 ring ring-line">
        <p className={`${label} flex items-center gap-2 text-mint`}>
          <span className="size-2 rounded-full bg-mint" /> ANSWERED
        </p>
        <AnswerText text={result.answer} />
        <ul className="space-y-2">
          {result.sources.map((s) => (
            <SourceCard key={s.n} source={s} />
          ))}
        </ul>
      </div>
    );
  }

  if (result.status === "unverified") {
    return (
      <div className="space-y-4 rounded-2xl bg-[#2a2312] p-6 ring ring-amber-line">
        <p className={`${label} flex items-center gap-2 text-amber`}>
          <AlertTriangle size={14} /> COULDN&apos;T VERIFY
        </p>
        <p className="text-lg leading-relaxed">
          I held this answer back because it named code I couldn&apos;t find.
        </p>
        {result.unsupported_claims && result.unsupported_claims.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm text-[#d9c49a]">
              Not found in the retrieved code
            </p>
            <ul className="flex flex-wrap gap-2">
              {result.unsupported_claims.map((c) => (
                <li
                  key={c}
                  className="rounded-lg bg-sunken px-2.5 py-1 font-mono text-sm text-[#ffd28a]"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  // not_sure, or anything unexpected: a calm refusal.
  return (
    <div className="space-y-3 rounded-2xl bg-panel-2 p-6 ring ring-line-strong">
      <p className={`${label} text-[#b7c2d0]`}>NOT SURE</p>
      <p className="text-lg leading-relaxed">
        I couldn&apos;t find a reliable answer to this in the code I searched.
      </p>
      <p className="text-muted">
        Try naming a file, function or feature, or ask about something more
        specific.
      </p>
      <button
        onClick={() => document.getElementById("question")?.focus()}
        className="cursor-pointer rounded-lg px-4 py-2.5 font-medium ring ring-line-strong"
      >
        Ask something else
      </button>
    </div>
  );
}

export default function TurnView({ turn }: { turn: Turn }) {
  return (
    <li className="space-y-4">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl bg-[#232b36] px-4 py-3 text-lg">
        {turn.question}
      </div>
      <Answer turn={turn} />
    </li>
  );
}
