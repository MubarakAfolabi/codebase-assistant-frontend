"use client";

import { useSidebarStore } from "@/store/useSidebarStore";
import { CodeXml, Plus } from "lucide-react";
import { useChatStore } from "@/store/useChatStore";
import RepoList from "@/components/repos/RepoList";
import { useReposStore } from "@/store/useReposStore";

export default function Sidebar() {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const closeSidebar = useSidebarStore((state) => state.closeSidebar);
  const clearChat = useChatStore((state) => state.clear);
  const openDialog = useReposStore((state) => state.openDialog);

  return (
    <aside
      className={`fixed inset-0 z-50 flex bg-black/50 md:static md:bg-transparent md:z-auto
     ${isOpen ? "visible" : "invisible md:visible"}`}
      onClick={closeSidebar}
    >
      <div
        className={`flex flex-col gap-10 bg-bg border-r border-r-line h-full w-[70%] max-w-md p-4 md:p-6
        transition-transform duration-300 md:translate-x-0 md:w-72 md:max-w-none md:shrink-0
       ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-amber w-fit text-amber-ink p-1 rounded-md">
              <CodeXml size={20} />
            </div>
            <h1>Codebase Assistant</h1>
          </div>

          <button
            onClick={closeSidebar}
            aria-label="Close menu"
            className="rotate-45 cursor-pointer md:hidden"
          >
            <Plus />
          </button>
        </header>

        <button
          type="button"
          onClick={() => {
            clearChat();
            closeSidebar();
          }}
          className="bg-panel flex items-center justify-center gap-1 ring ring-line w-full p-3 rounded-lg cursor-pointer font-semibold"
        >
          <div className="text-amber">
            <Plus />
          </div>
          New question
        </button>

        <div className="min-h-0 overflow-y-auto">
          <RepoList />
        </div>

        <div className="space-y-2 mt-auto">
          <button
            type="button"
            onClick={() => {
              closeSidebar();
              openDialog();
            }}
            className="flex items-center justify-center gap-1 border-2 border-line border-dotted w-full p-3 rounded-lg cursor-pointer font-semibold"
          >
            <div className="text-amber">
              <Plus size={20} />
            </div>
            Add a repository
          </button>

          <p className="text-center text-sm text-muted">
            Answers are written by an AI model from the code it finds and can be
            wrong. Always check the linked lines.
          </p>
        </div>
      </div>
    </aside>
  );
}
