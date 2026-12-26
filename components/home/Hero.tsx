"use client";

import { pickCurrent, useReposStore } from "@/store/useReposStore";

export default function Hero() {
  const repos = useReposStore((s) => s.repos);
  const selectedSlug = useReposStore((s) => s.selectedSlug);
  const name = pickCurrent(repos, selectedSlug)?.slug;

  return (
    <section className="p-4 space-y-6">
      <h2 className="flex flex-col font-display text-5xl lg:text-6xl font-semibold">
        Ask the code.
        <span className="text-amber">Get the lines.</span>
      </h2>

      <p className="text-faint text-lg">
        Plain-English questions about{" "}
        {name ? (
          <span className="text-ink font-mono">{name}</span>
        ) : (
          "a GitHub repository"
        )}. Every answer
        points to the exact file and lines it came from.
      </p>
    </section>
  );
}
