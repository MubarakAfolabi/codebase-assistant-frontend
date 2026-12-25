"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function QuestionForm() {
  const [question, setQuestion] = useState("");

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <form
      className="flex gap-2 bg-panel ring-2 ring-line rounded-2xl p-3 w-full max-w-3xl mx-auto"
      onSubmit={onSubmit}
    >
      <label htmlFor="question" className="sr-only">
        Your question
      </label>
      <input
        id="question"
        name="question"
        type="text"
        placeholder="Ask about this repo"
        maxLength={500}
        autoComplete="off"
        className="flex-1 min-w-0 text-lg outline-none border-none"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button
        type="submit"
        className="bg-amber text-amber-ink font-semibold p-3 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ArrowRight />
      </button>
    </form>
  );
}
