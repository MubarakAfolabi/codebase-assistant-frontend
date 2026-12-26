"use client";

import { AlertTriangle } from "lucide-react";
import { useReposStore, pickCurrent } from "@/store/useReposStore";

export default function RepoStatus() {
  const repos = useReposStore((s) => s.repos);
  const selectedSlug = useReposStore((s) => s.selectedSlug);
  const add = useReposStore((s) => s.add);
  const remove = useReposStore((s) => s.remove);
  const repo = pickCurrent(repos, selectedSlug);

  if (!repo || repo.status === "ready") return null;

  if (repo.status === "failed") {
    return (
      <div
        role="alert"
        className="mx-4 space-y-3 rounded-xl bg-amber-soft p-4 ring ring-amber-line"
      >
        <p className="flex items-center gap-2 font-semibold text-amber">
          <AlertTriangle size={18} /> Couldn&apos;t index {repo.slug}
        </p>
        <p className="text-sm">
          {repo.error ?? "Something went wrong. Please try again."}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => add(`https://github.com/${repo.slug}`)}
            className="cursor-pointer rounded-lg bg-amber px-3 py-2 text-sm font-semibold text-amber-ink"
          >
            Try again
          </button>
          {repo.id !== undefined && (
            <button
              onClick={() => remove(repo.id!)}
              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold ring ring-amber-line"
            >
              Remove
            </button>
          )}
        </div>
      </div>
    );
  }

  const total = repo.progress_total;
  const pct =
    total > 0
      ? Math.min(100, Math.round((repo.progress_done / total) * 100))
      : 0;

  return (
    <div
      className="mx-4 space-y-3 rounded-xl bg-panel p-4 ring ring-line"
      aria-live="polite"
    >
      <p className="font-semibold">
        Reading <span className="font-mono">{repo.slug}</span>
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        className="h-2 overflow-hidden rounded-full bg-sunken"
      >
        <div
          className="h-full bg-amber transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-sm text-muted">
        {total > 0
          ? `${repo.progress_done} of ${total} chunks · you can ask questions when it's done`
          : "Downloading and splitting the code…"}
      </p>
    </div>
  );
}
