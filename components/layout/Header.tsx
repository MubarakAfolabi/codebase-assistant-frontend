import { CodeXml, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-2 p-4 border-b border-b-faint">
      <div className="flex items-center gap-2">
        <div className="bg-amber w-fit text-amber-ink p-1 rounded-md">
          <CodeXml size={20} />
        </div>
        <h1>Codebase Assistant</h1>
      </div>

      <button className="bg-panel p-1 rounded-md ring ring-muted cursor-pointer">
        <Menu />
      </button>
    </header>
  );
}
