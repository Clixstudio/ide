import { Bell, GitBranch, Triangle } from "lucide-react";
import { Button } from "./ui/button";

export function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 right-0 z-50 flex h-8 items-center justify-between border-t border-border bg-background px-4 text-sm">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Triangle className="h-3 w-3 rotate-180 fill-current" />
                </Button>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <GitBranch size={16} />
                    <span>main</span>
                </div>
                <div className="flex items-center gap-2">
                    <span>Cursor Tab</span>
                    <Bell size={16} />
                </div>
            </div>
        </footer>
    );
}
