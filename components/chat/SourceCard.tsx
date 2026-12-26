import { ExternalLink } from "lucide-react";
import type { Source } from "@/types/chat";

export default function SourceCard({ source }: { source: Source }) {
  const lines =
    source.startLine === source.endLine ? `L${source.startLine}` : `L${source.startLine}–${source.endLine}`;

  return (
    <li className="rounded-xl bg-sunken ring ring-line-strong">
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 px-3 py-2">
          <span className="rounded-md bg-amber-soft px-1.5 text-xs font-semibold text-amber">{source.n}</span>
          <span className="min-w-0 truncate font-mono text-sm font-medium">{source.path}</span>
          <span className="shrink-0 font-mono text-xs text-muted">
            {lines}
            {source.symbol ? ` · ${source.symbol}` : ""}
          </span>
        </summary>
        <div className="space-y-2 border-t border-line px-3 py-3">
          <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-muted">
            {source.excerpt}
          </pre>
          {source.url && (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber"
            >
              View on GitHub <ExternalLink size={14} />
            </a>
          )}
        </div>
      </details>
    </li>
  );
}
