"use client";

import { pickCurrent, useReposStore } from "@/store/useReposStore";
import { useSidebarStore } from "@/store/useSidebarStore";
import { CodeXml, Menu, Plus } from "lucide-react";

export default function Header() {
  const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);
  const repos = useReposStore((s) => s.repos);
  const selectedSlug = useReposStore((s) => s.selectedSlug);
  const name = pickCurrent(repos, selectedSlug)?.slug;
  const openDialog = useReposStore((state) => state.openDialog);

  return (
    <header
      className={`${name ? "" : "md:hidden"} flex items-center justify-between gap-8 p-4 border-b border-b-line`}
    >
      <div className="min-w-0 flex-1 flex items-center gap-2">
        <div className="md:hidden shrink-0 bg-amber w-fit text-amber-ink p-1 rounded-md">
          <CodeXml size={20} />
        </div>
        {name ? (
          <div className="min-w-0 flex-1 bg-panel md:bg-transparent font-mono p-1 ring md:ring-0 ring-line rounded-md">
            <span className="block truncate">{name}</span>
          </div>
        ) : (
          <h1>Codebase Assistant</h1>
        )}
      </div>

      <div className="md:hidden  shrink-0 space-x-3">
        <button
          className="bg-panel p-1 rounded-md ring ring-line cursor-pointer"
          onClick={openDialog}
        >
          <Plus />
        </button>
        <button
          className="bg-panel p-1 rounded-md ring ring-line cursor-pointer"
          onClick={toggleSidebar}
        >
          <Menu />
        </button>
      </div>
    </header>
  );
}
