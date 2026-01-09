import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Folder, GitFork, Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="dark">
      <Header />
      <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 text-foreground pt-24">
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-2 mb-8">
            <Button
              variant="outline"
              className="h-24 w-full flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted"
            >
              <Folder size={20} />
              <span>Open project</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 w-full flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted"
            >
              <GitFork size={20} />
              <span>Clone repo</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 w-full flex-col justify-center gap-2 border-dashed bg-card hover:border-solid hover:bg-muted"
            >
              <Terminal size={20} />
              <span>Connect via SSH</span>
            </Button>
          </div>

          <div className="mt-8 w-full">
            <h2 className="mb-4 text-sm text-muted-foreground">
              Recent projects
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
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
