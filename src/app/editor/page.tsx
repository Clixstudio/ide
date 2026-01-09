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
      <div className="w-64 bg-zinc-900/50 flex flex-col border-r border-border">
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

          <div className="w-1/2 flex flex-col">
            <div className="flex-1 p-6 overflow-y-auto">
              <h2 className="text-xl font-bold mb-6">General</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-md font-semibold">Manage Account</h3>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <p className="text-muted-foreground">Manage your account and billing</p>
                    <Button variant="outline">Open</Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-md font-semibold">Upgrade to Pro</h3>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <p className="text-muted-foreground">Entry-level plan with access to premium models, unlimited Tab completions, and more.</p>
                    <Button>Upgrade</Button>
                  </div>
                </div>
                
                 <div>
                  <h3 className="text-md font-semibold">Upgrade to Ultra</h3>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <p className="text-muted-foreground">Get maximum value with 20x usage limits and early access to advanced features.</p>
                    <Button>Upgrade</Button>
                  </div>
                </div>

                <Separator />

                <h3 className="text-md font-semibold">Preferences</h3>
                <div className="flex items-center justify-between mt-2 text-sm">
                  <div>
                    <h4 className="font-medium">Sync layouts across windows</h4>
                    <p className="text-muted-foreground">When enabled, all windows share the same layout</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between mt-2 text-sm">
                     <h4 className="font-medium">Editor Settings</h4>
                    <p className="text-muted-foreground">Configure font, formatting, minimap and more</p>
                    <Button variant="outline">Open</Button>
                </div>
                 <div className="flex items-center justify-between mt-2 text-sm">
                     <h4 className="font-medium">Keyboard Shortcuts</h4>
                    <p className="text-muted-foreground">Configure keyboard shortcuts</p>
                    <Button variant="outline">Open</Button>
                </div>
                 <div className="flex items-center justify-between mt-2 text-sm">
                     <h4 className="font-medium">Import Settings from VS Code</h4>
                    <p className="text-muted-foreground">Import settings, extensions, and keybindings from VS Code</p>
                    <Button variant="outline">Import</Button>
                </div>
                <div className="flex items-center justify-between mt-2 text-sm">
                     <h4 className="font-medium">Reset "Don't Ask Again" Dialogs</h4>
                    <p className="text-muted-foreground">See warnings and tips that you've hidden</p>
                    <Button variant="outline">Show</Button>
                </div>

                <Separator />

                <h3 className="text-md font-semibold">Notifications</h3>
                <div className="flex items-center justify-between mt-2 text-sm">
                    <div>
                        <h4 className="font-medium">System Notifications</h4>
                        <p className="text-muted-foreground">Show system notifications when Agent completes or needs attention</p>
                    </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between mt-2 text-sm">
                    <div>
                        <h4 className="font-medium">System Tray Icon</h4>
                    </div>
                  <Switch />
                </div>
              </div>

            </div>
            <div className="border-t border-border p-4 flex items-center justify-between text-sm">
              <p className="text-muted-foreground">Ctrl+K to generate command</p>
            </div>
          </div>

          <div className="w-1/4 flex flex-col bg-zinc-900/50 border-l border-border">
             <div className="p-2 border-b border-border flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span>w project manager with app builder</span>
                </div>
                <div>
                     <Button variant="ghost" size="icon" className="h-6 w-6"><Plus className="h-4 w-4" /></Button>
                </div>
             </div>
             <div className="flex-1 p-4 space-y-4 text-sm overflow-y-auto">
                <p>when npm run build seeing error and used thid installe method npm run installall fix and run web</p>
                <div className="bg-zinc-800 p-2 rounded-md font-mono text-xs">
                    <p className="text-green-400">&gt; import &#123; Zap, GitBranch, Globe, Databa</p>
                    <p className="text-red-400">- import &#123; Zap, GitBranch, Globe, Databa</p>
                </div>
                <div className="bg-zinc-800 p-2 rounded-md font-mono text-xs">
                    <p>LogicToolbar.tsx +1-1</p>
                    <p>nodes: [</p>
                    <p>&#123; type: 'action' as NodeType, ic</p>
                    <p>&#123; type: 'action' as NodeType, ic</p>
                    <p>&#123; type: 'navigation' as NodeType</p>
                    <p>]</p>
                </div>
                <div>
                    <p>Found 5 errors in components</p>
                    <p>Ran command: cd, npm run</p>
                    <div className="bg-zinc-800 p-2 rounded-md font-mono text-xs mt-2">
                        <p>$ cd web &amp;&amp; npm run build</p>
                        <p className="text-red-500">-&gt; FullyQualifiedErrorId : InvalidEndDFLine</p>
                    </div>
                </div>
                <p>Running the build command with PowerShell syntax:</p>
                <div className="bg-zinc-800 p-2 rounded-md font-mono text-xs mt-2">
                    <p>Cancelled command: cd, npm run</p>
                    <p>$ cd web; npm run build</p>
                    <p className="text-muted-foreground">can be found in: C:\Users\HP\AppData\Local\npm-cache\_logs\...</p>
                </div>
             </div>
             <div className="p-2 border-t border-border flex justify-end">
                <Button>Review</Button>
             </div>
          </div>
        </div>

        {/* Bottom Terminal */}
        <div className="h-32 border-t border-border">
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
