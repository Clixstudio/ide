"use client";

import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Input } from "./ui/input";
import { Maximize, Search, Settings, User } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useState } from "react";

export function TopBar() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullScreen(false);
      }
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex h-12 items-center justify-between border-b border-border bg-background/95 px-2 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex w-1/3 items-center gap-2">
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
      <div className="flex w-1/3 justify-center">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search" className="pl-9 h-8 bg-zinc-800 border-zinc-700 rounded-full" />
        </div>
      </div>
      <div className="flex w-1/3 items-center justify-end gap-2">
        <Button variant="ghost" size="icon" onClick={toggleFullScreen} className="h-8 w-8">
          <Maximize size={16} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
            <Settings size={16} />
        </Button>
        <Avatar className="h-8 w-8">
            <AvatarImage src="https://picsum.photos/seed/avatar/32/32" />
            <AvatarFallback>
                <User size={16} />
            </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
