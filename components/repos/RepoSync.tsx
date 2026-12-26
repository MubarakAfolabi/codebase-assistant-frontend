"use client";

import { useEffect } from "react";
import { useReposStore } from "@/store/useReposStore";

// Loads the repository list once, then re-checks every 2 seconds while something is indexing.
export default function RepoSync() {
  const refresh = useReposStore((s) => s.refresh);
  const indexing = useReposStore((s) => s.repos.some((r) => r.status === "indexing"));

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!indexing) return;
    const timer = setInterval(refresh, 2000);
    return () => clearInterval(timer);
  }, [indexing, refresh]);

  return null;
}
