"use client"

import { cn } from "@/lib/utils"
import type { AIModule } from "@/lib/ai-modules"
import { 
  Receipt, 
  Landmark, 
  Search, 
  Calculator, 
  FileText, 
  TrendingUp, 
  ShieldCheck, 
  BookOpen,
  ChevronLeft,
  Sparkles,
  Home,
  ScanLine
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

const iconMap: Record<string, React.ElementType> = {
  "receipt": Receipt,
  "landmark": Landmark,
  "search": Search,
  "calculator": Calculator,
  "file-text": FileText,
  "trending-up": TrendingUp,
  "shield-check": ShieldCheck,
  "book-open": BookOpen,
  "file-scan": ScanLine,
}

interface SidebarProps {
  modules: AIModule[]
  selectedModule: AIModule | null
  onSelectModule: (module: AIModule | null) => void
  isOpen: boolean
  onToggle: () => void
}

export function Sidebar({ modules, selectedModule, onSelectModule, isOpen, onToggle }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:relative z-50 h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300",
        isOpen ? "w-64 translate-x-0" : "w-0 -translate-x-full lg:w-16 lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="h-16 border-b border-sidebar-border flex items-center justify-between px-4">
          {isOpen ? (
            <>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <span className="font-bold text-sidebar-foreground text-lg">CMA AI</span>
                  <p className="text-[10px] text-muted-foreground -mt-0.5">Intelligence Suite</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="hidden lg:flex"
                onClick={onToggle}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden lg:flex mx-auto"
              onClick={onToggle}
            >
              <Sparkles className="w-5 h-5 text-primary" />
            </Button>
          )}
        </div>
        
        {/* Navigation */}
        <ScrollArea className="flex-1 py-4">
          <div className="px-3 space-y-1">
            {/* Dashboard link */}
            <Button
              variant={selectedModule === null ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-11",
                !isOpen && "lg:justify-center lg:px-0"
              )}
              onClick={() => onSelectModule(null)}
            >
              <Home className="w-4 h-4 shrink-0" />
              {isOpen && <span>Dashboard</span>}
            </Button>
            
            <div className={cn("py-3", isOpen ? "px-2" : "px-0")}>
              {isOpen && (
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  AI Assistants
                </span>
              )}
              {!isOpen && <div className="h-px bg-border mx-2" />}
            </div>
            
            {modules.map((module) => {
              const Icon = iconMap[module.icon] || Sparkles
              const isSelected = selectedModule?.id === module.id
              
              return (
                <Button
                  key={module.id}
                  variant={isSelected ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-11 group relative",
                    !isOpen && "lg:justify-center lg:px-0",
                    isSelected && "bg-primary/10 text-primary hover:bg-primary/15"
                  )}
                  onClick={() => onSelectModule(module)}
                >
                  <div className={cn(
                    "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all",
                    isSelected 
                      ? `bg-gradient-to-br ${module.color}` 
                      : "bg-muted group-hover:bg-muted/80"
                  )}>
                    <Icon className={cn(
                      "w-4 h-4",
                      isSelected ? "text-white" : "text-muted-foreground"
                    )} />
                  </div>
                  {isOpen && (
                    <div className="flex-1 text-left">
                      <span className="block text-sm font-medium">{module.shortName}</span>
                    </div>
                  )}
                  {!isOpen && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-popover border rounded-md text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                      {module.name}
                    </div>
                  )}
                </Button>
              )
            })}
          </div>
        </ScrollArea>
        
        {/* Footer */}
        {isOpen && (
          <div className="p-4 border-t border-sidebar-border">
            <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
              <p className="text-xs font-medium text-foreground">Pro Tip</p>
              <p className="text-[10px] text-muted-foreground mt-1">
                Each AI assistant is specialized for specific CMA tasks. Select one to begin.
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
