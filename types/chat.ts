export type Source = {
  n: number;
  repo: string;
  path: string;
  startLine: number;
  endLine: number;
  symbol: string | null;
  /** A GitHub link to those lines, or null for local repositories. */
  url: string | null;
  excerpt: string;
  score: number;
};

export type ChatResult = {
  status: "ok" | "not_sure" | "unverified" | "invalid";
  answer: string;
  sources: Source[];
  reason?: string;
  /** Names the answer mentioned that were not in the retrieved code. */
  unsupported_claims?: string[];
};

export type Turn = {
  id: number;
  repo: string;
  question: string;
  state: "loading" | "done" | "error";
  result?: ChatResult;
  error?: string;
};
