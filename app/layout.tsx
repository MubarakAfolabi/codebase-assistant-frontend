import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import RepoSync from "@/components/repos/RepoSync";
import AddRepoDialog from "@/components/repos/AddRepoDialog";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Codebase Assistant",
  description:
    "Ask questions about a GitHub repository and get answers that cite the exact files and lines.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${grotesk.variable}`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink font-sans antialiased">
        <div className="flex min-h-dvh">
          <Sidebar />
          <main className="flex-1 min-w-0">{children}</main>
        </div>
        <RepoSync />
        <AddRepoDialog />
      </body>
    </html>
  );
}
