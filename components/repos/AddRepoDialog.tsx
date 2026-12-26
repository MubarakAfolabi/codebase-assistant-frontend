"use client";

import { Check, Github, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useReposStore } from "@/store/useReposStore";

const NOTES = [
  "Public repositories only",
  "Small to medium projects, up to about 300 chunks of code",
  "Takes one to three minutes",
];

export default function AddRepoDialog() {
  const open = useReposStore((s) => s.dialogOpen);
  // Mounted only while open, so the fields start empty every time.
  return open ? <DialogBody /> : null;
}

function DialogBody() {
  const close = useReposStore((s) => s.closeDialog);
  const add = useReposStore((s) => s.add);

  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!url.trim() || busy) return;
    setBusy(true);
    setError(null);
    const message = await add(url.trim());
    setBusy(false);
    if (message) setError(message);
  };

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-repo-title"
        className="w-full max-w-lg space-y-5 rounded-2xl bg-panel p-6 ring ring-line-strong"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="add-repo-title"
              className="font-display text-2xl font-semibold"
            >
              Add a repository
            </h2>
            <p className="text-muted">
              Paste a GitHub link. It&apos;s private to you and deleted after 24
              hours.
            </p>
          </div>
          <button
            onClick={close}
            aria-label="Close"
            className="cursor-pointer text-muted"
          >
            <X />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <label htmlFor="repo-url" className="sr-only">
            GitHub link
          </label>
          <div
            className={`flex items-center gap-2 rounded-xl bg-sunken p-3 ring-2 ${
              error ? "ring-amber-line" : "ring-line"
            }`}
          >
            {/* <Github size={20} className="shrink-0 text-muted" /> */}
            <input
              id="repo-url"
              autoFocus
              type="url"
              inputMode="url"
              autoComplete="off"
              placeholder="https://github.com/owner/name"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? "repo-url-error" : undefined}
              className="min-w-0 flex-1 border-none bg-transparent font-mono outline-none"
            />
          </div>

          {error && (
            <p
              id="repo-url-error"
              role="alert"
              className="rounded-lg bg-amber-soft p-3 text-sm text-amber ring ring-amber-line"
            >
              {error}
            </p>
          )}

          <ul className="space-y-2 text-sm text-muted">
            {NOTES.map((note) => (
              <li key={note} className="flex items-center gap-2">
                <Check size={16} className="text-mint" />
                {note}
              </li>
            ))}
          </ul>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={close}
              className="cursor-pointer rounded-lg px-4 py-3 font-semibold ring ring-line"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!url.trim() || busy}
              className="cursor-pointer rounded-lg bg-amber px-4 py-3 font-semibold text-amber-ink disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? "Adding…" : "Add repository"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
