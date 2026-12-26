// Turns "[1]" into a numbered chip and `name` into inline code. Everything else stays plain text.
export default function AnswerText({ text }: { text: string }) {
  const parts = text.split(/(\[\d+\]|`[^`\n]+`)/g);
  return (
    <p className="whitespace-pre-wrap text-lg leading-relaxed">
      {parts.map((part, i) => {
        if (/^\[\d+\]$/.test(part)) {
          return (
            <span
              key={i}
              className="mx-0.5 inline-block rounded-md bg-amber-soft px-1.5 align-baseline text-sm font-semibold text-amber"
            >
              {part.slice(1, -1)}
            </span>
          );
        }
        if (/^`[^`\n]+`$/.test(part)) {
          return (
            <code key={i} className="rounded-md bg-panel-2 px-1.5 py-0.5 font-mono text-[0.9em]">
              {part.slice(1, -1)}
            </code>
          );
        }
        return part;
      })}
    </p>
  );
}
