import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReflexionOS — Self-Improving AI Agent Platform",
  description: "Autonomous agents that fail, reflect, and improve. Built for the Self-Improving Agents Hackathon.",
};

import { Sidebar } from "@/components/Sidebar";
import { DemoToggle } from "@/components/DemoToggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex h-screen overflow-hidden bg-background text-foreground`}
      >
        <Sidebar aria-label="Main Navigation" />
        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="h-14 border-b border-white/5 bg-black/20 backdrop-blur flex items-center px-6 justify-between shrink-0">
            <div className="text-xs text-muted-foreground font-mono">dashboard</div>
            <div className="flex items-center gap-4">
              <DemoToggle />
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-[10px] font-bold text-primary">A</span>
              </div>
            </div>
          </header>
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
