import { create } from "zustand";
import { addRepo, ApiError, fetchRepos, removeRepo } from "@/lib/api";
import type { Repo } from "@/types/repos";

type ReposStore = {
  repos: Repo[];
  loaded: boolean;
  selectedSlug: string | null;
  dialogOpen: boolean;
  openDialog: () => void;
  closeDialog: () => void;
  select: (slug: string) => void;
  refresh: () => Promise<void>;
  add: (url: string) => Promise<string | null>;
  remove: (id: number) => Promise<void>;
};

export const useReposStore = create<ReposStore>((set, get) => ({
  repos: [],
  loaded: false,
  selectedSlug: null,
  dialogOpen: false,
  openDialog: () => set({ dialogOpen: true }),
  closeDialog: () => set({ dialogOpen: false }),
  select: (slug) => set({ selectedSlug: slug }),

  refresh: async () => {
    try {
      const repos = await fetchRepos();
      set({ repos, loaded: true });
    } catch {
      set({ loaded: true });
    }
  },

  add: async (url) => {
    try {
      const { slug } = await addRepo(url);
      await get().refresh();
      set({ selectedSlug: slug, dialogOpen: false });
      return null;
    } catch (err) {
      return err instanceof ApiError
        ? err.message
        : "Something went wrong. Please try again.";
    }
  },

  remove: async (id) => {
    try {
      await removeRepo(id);
    } catch {}
    await get().refresh();
  },
}));

export function pickCurrent(
  repos: Repo[],
  selectedSlug: string | null,
): Repo | undefined {
  return (
    repos.find((r) => r.slug === selectedSlug) ??
    repos.find((r) => r.status === "ready") ??
    repos[0]
  );
}
