"use client";

import { Folder, GitFork, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CursorLogo } from "@/components/cursor-logo";

export default function Home() {
  return (
    <div className="dark">
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 text-foreground">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <CursorLogo className="h-10 w-10 text-foreground" />
            <h1 className="text-2xl font-semibold tracking-tighter">CURSOR</h1>
            <p className="text-sm text-muted-foreground">
              Free Plan
              <span className="mx-1">•</span>
              <a href="#" className="underline hover:text-foreground">
                Upgrade
              </a>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-2">
            <Button variant="outline" className="h-24 w-48 flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted">
              <Folder size={20} />
              <span>Open project</span>
            </Button>
            <Button variant="outline" className="h-24 w-48 flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted">
              <GitFork size={20} />
              <span>Clone repo</span>
            </Button>
            <Button variant="outline" className="h-24 w-48 flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted">
              <Terminal size={20} />
              <span>Connect via SSH</span>
            </Button>
          </div>

          <div className="mt-8 w-full max-w-lg">
            <h2 className="mb-4 text-sm text-muted-foreground">Recent projects</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <a href="#" className="hover:underline">inspo</a>
                <span className="text-muted-foreground">C:\Users\HP\Documents</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
