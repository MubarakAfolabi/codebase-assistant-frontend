"use client";

import { AlertTriangle, Loader2, X } from "lucide-react";
import { useReposStore, pickCurrent } from "@/store/useReposStore";
import { useSidebarStore } from "@/store/useSidebarStore";
import type { Repo } from "@/types/repos";

const percent = (r: Repo) =>
  r.progress_total > 0
    ? Math.min(100, Math.round((r.progress_done / r.progress_total) * 100))
    : 0;

function RepoItem({ repo, active }: { repo: Repo; active: boolean }) {
  const select = useReposStore((s) => s.select);
  const remove = useReposStore((s) => s.remove);
  const closeSidebar = useSidebarStore((s) => s.closeSidebar);

  return (
    <li className="group flex items-center gap-1">
      <button
        type="button"
        onClick={() => {
          select(repo.slug);
          closeSidebar();
        }}
        aria-current={active}
        className={`flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-lg p-3 text-left ${
          active ? "bg-panel ring ring-line" : "hover:bg-panel-2"
        }`}
      >
        {repo.status === "indexing" && (
          <Loader2 size={16} className="shrink-0 animate-spin text-amber" />
        )}
        {repo.status === "failed" && (
          <AlertTriangle size={16} className="shrink-0 text-amber" />
        )}
        {repo.status === "ready" && (
          <span className="size-2 shrink-0 rounded-full bg-mint" />
        )}
        <span className="truncate font-mono text-sm">{repo.slug}</span>
        {repo.status === "indexing" && (
          <span className="ml-auto text-sm text-muted">{percent(repo)}%</span>
        )}
      </button>
      {repo.mine && repo.id !== undefined && (
        <button
          type="button"
          aria-label={`Remove ${repo.slug}`}
          onClick={() => remove(repo.id!)}
          className="cursor-pointer p-2 text-muted hover:text-ink"
        >
          <X size={16} />
        </button>
      )}
    </li>
  );
}

function Group({
  title,
  repos,
  currentSlug,
}: {
  title: string;
  repos: Repo[];
  currentSlug?: string;
}) {
  if (repos.length === 0) return null;
  return (
    <section className="space-y-1">
      <h2 className="text-sm font-semibold text-muted">{title}</h2>
      <ul>
        {repos.map((r) => (
          <RepoItem
            key={`${r.mine ? "m" : "s"}-${r.slug}`}
            repo={r}
            active={r.slug === currentSlug}
          />
        ))}
      </ul>
    </section>
  );
}

export default function RepoList() {
  const repos = useReposStore((s) => s.repos);
  const loaded = useReposStore((s) => s.loaded);
  const selectedSlug = useReposStore((s) => s.selectedSlug);
  const current = pickCurrent(repos, selectedSlug);

  if (!loaded)
    return <div className="text-sm font-semibold text-muted">LOADING…</div>;
  if (repos.length === 0) {
    return (
      <div className="text-sm font-semibold text-muted">
        NO REPOSITORIES INDEXED
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Group
        title="REPOSITORIES"
        repos={repos.filter((r) => !r.mine)}
        currentSlug={current?.slug}
      />
      <Group
        title="ADDED BY YOU · DELETED IN 24H"
        repos={repos.filter((r) => r.mine)}
        currentSlug={current?.slug}
      />
    </div>
  );
}
