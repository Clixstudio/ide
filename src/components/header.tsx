import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { CursorLogo } from "./cursor-logo";
import { Button } from "./ui/button";
import { Bell, Settings, User } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <CursorLogo className="h-6 w-6 text-foreground" />
          <h1 className="text-lg font-semibold tracking-tighter">CURSOR</h1>
        </div>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New Tab <MenubarShortcut>⌘T</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                New Window <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled>New Incognito Window</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                Share...
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                Print... <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
               <MenubarItem>
                Undo <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                Cut
              </MenubarItem>
               <MenubarItem>
                Copy
              </MenubarItem>
               <MenubarItem>
                Paste
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
               <MenubarItem>
                Reload
              </MenubarItem>
               <MenubarItem>
                Force Reload
              </MenubarItem>
               <MenubarSeparator />
               <MenubarItem>
                Toggle Fullscreen
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Profiles</MenubarTrigger>
            <MenubarContent>
               <MenubarItem>
                Profile 1
              </MenubarItem>
               <MenubarItem>
                Profile 2
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
            <Bell className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon">
            <Settings className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon">
            <User className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
