"use client";

import { useSidebarStore } from "@/store/useSidebarStore";
import { CodeXml, Menu } from "lucide-react";

export default function Header() {
  const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);

  return (
    <header className="md:hidden flex items-center justify-between gap-2 p-4 border-b border-b-line">
      <div className="flex items-center gap-2">
        <div className="bg-amber w-fit text-amber-ink p-1 rounded-md">
          <CodeXml size={20} />
        </div>
        <h1>Codebase Assistant</h1>
      </div>

      <button
        className="bg-panel p-1 rounded-md ring ring-line cursor-pointer"
        onClick={toggleSidebar}
      >
        <Menu />
      </button>
    </header>
  );
}
