"use client"

import { useState } from "react"
import { aiModules, type AIModule } from "@/lib/ai-modules"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/dashboard"
import { ChatInterface } from "@/components/chat-interface"
import { InvoiceProcessor } from "@/components/invoice-processor"

export default function Home() {
  const [selectedModule, setSelectedModule] = useState<AIModule | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar 
        modules={aiModules}
        selectedModule={selectedModule}
        onSelectModule={setSelectedModule}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header 
          selectedModule={selectedModule}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <main className="flex-1 overflow-hidden">
          {selectedModule ? (
            selectedModule.isInvoiceProcessor ? (
              <InvoiceProcessor key={selectedModule.id} />
            ) : (
              <ChatInterface key={selectedModule.id} module={selectedModule} />
            )
          ) : (
            <Dashboard 
              modules={aiModules}
              onSelectModule={setSelectedModule}
            />
          )}
        </main>
      </div>
    </div>
  )
}
