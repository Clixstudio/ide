import { Button } from "@/components/ui/button";
import { EdgeLogo } from "@/components/edge-logo";
import { Folder, GitFork, Terminal } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col pt-12">
      <main className="flex flex-1 flex-col items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <EdgeLogo className="h-16 w-16 text-foreground" />
            <h1 className="text-2xl font-semibold tracking-tighter">EDGE</h1>
            <p className="text-sm text-muted-foreground">
              Free Plan{" "}
              <Link href="#" className="underline hover:text-foreground">
                Upgrade
              </Link>
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-4">
            <Button
              variant="outline"
              className="h-20 w-40 flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted"
              asChild
            >
              <Link href="/editor">
                <Folder size={20} />
                <span>Open project</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-20 w-40 flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted"
            >
              <GitFork size={20} />
              <span>Clone repo</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 w-40 flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted"
            >
              <Terminal size={20} />
              <span>Connect via SSH</span>
            </Button>
          </div>
          <div className="mt-4 w-full max-w-lg">
            <h2 className="mb-2 text-xs text-muted-foreground">
              Recent projects
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <a href="#" className="hover:underline">
                  inspo
                </a>
                <span className="text-muted-foreground">
                  C:\Users\HP\Documents
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
