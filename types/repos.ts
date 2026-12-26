export type RepoStatus = "indexing" | "ready" | "failed";

export type Repo = {
  id?: number;
  slug: string;
  status: RepoStatus;
  progress_done: number;
  progress_total: number;
  error: string | null;
  expires_at: string | null;
  mine?: boolean;
  chunks?: number;
};
