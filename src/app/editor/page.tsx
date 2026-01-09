"use client";
import {
  File,
  ChevronDown,
  ChevronRight,
  Settings,
  Book,
  Bot,
  Cloud,
  Code2,
  GitBranch,
  Globe,
  HardDrive,
  Keyboard,
  Library,
  LifeBuoy,
  MessageSquare,
  Network,
  Puzzle,
  Search,
  Sliders,
  Terminal,
  FileText,
  User,
  GitCommit,
  Clock,
  X,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

const settingsItems = [
  { icon: Settings, label: "General", active: true },
  { icon: Bot, label: "Agents" },
  { icon: FileText, label: "Tab" },
  { icon: Puzzle, label: "Models" },
  { icon: Cloud, label: "Cloud Agents" },
  { icon: Code2, label: "Tools & MCP" },
  { icon: Library, label: "Rules and Commands" },
  { icon: Network, label: "Indexing & Docs" },
  { icon: GitBranch, label: "Network" },
  { icon: Sliders, label: "Beta" },
  { icon: Book, label: "Docs" },
];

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

export default function EditorPage() {
  return (
    <div className="flex h-screen bg-background text-foreground pt-12 pb-8">
      {/* Left Sidebar */}
      <div className="w-60 bg-zinc-900/50 flex flex-col border-r border-border">
        <div className="p-2">
          <Input placeholder="Search" className="h-8 bg-zinc-800 border-zinc-700" />
        </div>
        <div className="p-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-6 w-6"><Search className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="h-6 w-6"><GitBranch className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="h-6 w-6"><HardDrive className="h-4 w-4" /></Button>
          </div>
          <div>
            <Button variant="ghost" size="icon" className="h-6 w-6"><ChevronDown className="h-4 w-4" /></Button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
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
        </div>
        <div className="p-2 border-t border-border">
          <h3 className="text-xs font-bold uppercase text-muted-foreground px-2 mb-2">Outline</h3>

          <h3 className="text-xs font-bold uppercase text-muted-foreground px-2 my-2">Timeline</h3>

        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar for main content */}
        <div className="flex items-center justify-between border-b border-border h-10 px-4">
          <div className="flex items-center gap-4">
            <Tabs defaultValue="editor" className="h-10 -mb-px">
              <TabsList className="bg-transparent p-0 border-none gap-4">
                <TabsTrigger value="agents" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none p-0 h-10">Agents</TabsTrigger>
                <TabsTrigger value="editor" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none p-0 h-10">Editor</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="flex items-center border-b border-border h-10 px-4">
            <div className="flex items-center gap-2 text-sm bg-muted p-1 rounded-md">
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-background">
                    <FileText className="h-4 w-4" />
                    <span>Toolbar.tsx</span>
                    <X className="h-4 w-4" />
                </div>
                 <div className="flex items-center gap-1 px-2 py-0.5 rounded-md">
                    <span>Inspo Platform - Visual App Builder</span>
                 </div>
                 <div className="flex items-center gap-1 px-2 py-0.5 rounded-md">
                    <span>Cursor Settings</span>
                    <X className="h-4 w-4" />
                </div>
            </div>
             <div className="ml-auto">
                <Button variant="ghost" size="icon" className="h-6 w-6"><Plus className="h-4 w-4" /></Button>
             </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Settings Section */}
          <div className="w-1/4 flex flex-col border-r border-border p-4 space-y-4 overflow-y-auto">
            <div className="flex items-center gap-2">
              <User className="h-6 w-6" />
              <div>
                <p className="text-sm font-semibold">clixforbusiness@gmail.com</p>
                <p className="text-xs text-muted-foreground">Free Plan</p>
              </div>
            </div>
            <Input placeholder="Search settings Ctrl+F" className="h-8 bg-zinc-800 border-zinc-700" />
            <nav className="flex flex-col space-y-1">
              {settingsItems.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md ${item.active
                    ? "bg-muted font-semibold"
                    : "hover:bg-muted/50"
                    }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="flex-1 p-6 overflow-y-auto">
              {/* This area is now blank */}
            </div>
            <div className="border-t border-border p-4 flex items-center justify-between text-sm">
              <p className="text-muted-foreground">Ctrl+K to generate command</p>
            </div>
          </div>
        </div>

        {/* Bottom Terminal */}
        <div className="h-48 border-t border-border">
          <Tabs defaultValue="terminal" className="h-full flex flex-col">
            <TabsList className="bg-zinc-900/50 justify-start rounded-none border-b border-border">
              <TabsTrigger value="problems">Problems</TabsTrigger>
              <TabsTrigger value="output">Output</TabsTrigger>
              <TabsTrigger value="debug">Debug Console</TabsTrigger>
              <TabsTrigger value="terminal">Terminal</TabsTrigger>
              <TabsTrigger value="ports">Ports</TabsTrigger>
            </TabsList>
            <TabsContent value="terminal" className="flex-1 bg-zinc-900/50 p-2 text-xs font-mono overflow-auto mt-0">
              <p>./src/components/logic/NodeTypes.tsx</p>
              <p className="text-red-400">Attempted import error: 'Function' is not exported from '__barrel_optimize__?...'</p>
              <p>Import trace for requested module:</p>
              <p>./src/components/logic/NodeTypes.tsx</p>
              <p>./src/components/LogicEditor.tsx</p>
              <p>./src/app/project/[id]/page.tsx</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
