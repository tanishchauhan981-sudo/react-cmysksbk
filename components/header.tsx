"use client"

import { Menu, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { AIModule } from "@/lib/ai-modules"

interface HeaderProps {
  selectedModule: AIModule | null
  onMenuClick: () => void
}

export function Header({ selectedModule, onMenuClick }: HeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm px-4 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        {selectedModule ? (
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${selectedModule.color} flex items-center justify-center`}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">{selectedModule.name}</h1>
              <p className="text-xs text-muted-foreground">{selectedModule.description}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <h1 className="font-semibold text-foreground">CMA AI Suite</h1>
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-primary">AI Powered</span>
        </div>
      </div>
    </header>
  )
}
