import type { ChatResult } from "@/types/chat";
import type { Repo } from "@/types/repos";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001").replace(/\/$/, "");

// A random id kept in this browser. It is not a login: it only keeps added repositories private.
let memoryId: string | null = null;

export function getSessionId(): string {
  if (memoryId) return memoryId;
  try {
    const saved = localStorage.getItem("ca-session");
    if (saved && /^[A-Za-z0-9-]{16,64}$/.test(saved)) return (memoryId = saved);
    const fresh = crypto.randomUUID();
    localStorage.setItem("ca-session", fresh);
    return (memoryId = fresh);
  } catch {
    // Storage blocked: keep the id for this tab only.
    return (memoryId = crypto.randomUUID());
  }
}

export class ApiError extends Error {}

async function request<T>(path: string, init: RequestInit = {}): Promise<{ status: number; body: T }> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        "X-Session-Id": getSessionId(),
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError("Can't reach the server. Check your connection and try again.");
  }
  const body = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new ApiError(body.error ?? "Something went wrong. Please try again.");
  return { status: res.status, body };
}

export async function fetchRepos(): Promise<Repo[]> {
  const { body } = await request<{ repos: Repo[] }>("/repos");
  return body.repos;
}

export async function addRepo(url: string): Promise<{ slug: string }> {
  const { body } = await request<{ repo: { slug: string } }>("/repos", {
    method: "POST",
    body: JSON.stringify({ url }),
  });
  return { slug: body.repo.slug };
}

export async function removeRepo(id: number): Promise<void> {
  await request(`/repos/${id}`, { method: "DELETE" });
}

export async function askQuestion(question: string, repo: string): Promise<ChatResult> {
  const { body } = await request<ChatResult>("/chat", {
    method: "POST",
    body: JSON.stringify({ question, repo }),
  });
  return body;
}
