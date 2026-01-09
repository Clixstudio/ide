import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Input } from "./ui/input";
import { ChevronLeft, ChevronRight, Circle, HelpCircle, LayoutGrid, Search, Square } from "lucide-react";
import { Button } from "./ui/button";

export function TopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex h-12 items-center justify-between border-b border-border bg-background/95 px-2 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-2">
        <Menubar className="border-none bg-transparent p-1">
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">File</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">Edit</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">Selection</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">View</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">Go</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">Run</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">Terminal</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="px-2 py-1 text-xs">Help</MenubarTrigger>
          </MenubarMenu>
        </Menubar>
      </div>
      <div className="flex-1 max-w-sm relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search" className="pl-9 h-8 bg-zinc-800 border-zinc-700" />
      </div>
      <div className="flex items-center gap-2">
         <Button variant="ghost" size="icon" className="h-6 w-6">
            <Circle size={12} fill="currentColor" className="text-red-500" />
        </Button>
         <Button variant="ghost" size="icon" className="h-6 w-6">
            <Circle size={12} fill="currentColor" className="text-yellow-500" />
        </Button>
         <Button variant="ghost" size="icon" className="h-6 w-6">
            <Circle size={12} fill="currentColor" className="text-green-500" />
        </Button>
      </div>
    </div>
  );
}
