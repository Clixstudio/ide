"use client";
import {
  File,
  ChevronDown,
  ChevronRight,
  GitBranch,
  HardDrive,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const fileExplorerItems = [
  { icon: ChevronDown, label: "INPSO", indent: false, open: true },
  { icon: ChevronRight, label: "mobile", indent: true, open: false },
  { icon: ChevronRight, label: "node_modules", indent: true, open: false },
  { icon: ChevronRight, label: "shared", indent: true, open: false },
  { icon: ChevronRight, label: "web", indent: true, open: false },
  { icon: GitBranch, label: ".gitignore", indent: true, open: false, isFile: true },
  { icon: File, label: "package-lock.json", indent: true, open: false, isFile: true },
  { icon: File, label: "package.json", indent: true, open: false, isFile: true },
  { icon: File, label: "README.md", indent: true, open: false, isFile: true },
];

type SidebarView = 'files' | 'git' | 'drive';

export default function EditorPage() {
  const [activeView, setActiveView] = useState<SidebarView>('files');

  return (
    <div className="flex h-screen bg-background text-foreground pt-12 pb-8">
      {/* Left Sidebar */}
      <div className="w-60 bg-zinc-900/50 flex flex-col border-r border-border">
        <div className="p-2 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <Button variant={activeView === 'files' ? "secondary" : "ghost"} size="icon" className="h-6 w-6" onClick={() => setActiveView('files')}><File className="h-4 w-4" /></Button>
            <Button variant={activeView === 'git' ? "secondary" : "ghost"} size="icon" className="h-6 w-6" onClick={() => setActiveView('git')}><GitBranch className="h-4 w-4" /></Button>
            <Button variant={activeView === 'drive' ? "secondary" : "ghost"} size="icon" className="h-6 w-6" onClick={() => setActiveView('drive')}><HardDrive className="h-4 w-4" /></Button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {activeView === 'files' && (
            <ul className="text-sm">
              {fileExplorerItems.map((item, index) => (
                <li
                  key={index}
                  className={`flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-muted ${item.indent ? "pl-6" : ""
                    }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          )}
          {activeView === 'git' && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Wrench className="h-8 w-8 mb-2" />
                <p className="text-sm">Under Development</p>
            </div>
          )}
           {activeView === 'drive' && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Wrench className="h-8 w-8 mb-2" />
                <p className="text-sm">Under Development</p>
            </div>
          )}
        </div>
        <div className="p-2 border-t border-border">
          <h3 className="text-xs font-bold uppercase text-muted-foreground px-2 mb-2">Outline</h3>

          <h3 className="text-xs font-bold uppercase text-muted-foreground px-2 my-2">Timeline</h3>

        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative">
        {/* This area is now blank, ready for your content */}
      </div>
    </div>
  );
}
