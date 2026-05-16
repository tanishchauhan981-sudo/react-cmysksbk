"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import type { AIModule } from "@/lib/ai-modules"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { 
  Send, 
  Sparkles, 
  User,
  RotateCcw,
  Copy,
  Check,
  Loader2,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface ChatInterfaceProps {
  module: AIModule
}

export function ChatInterface({ module }: ChatInterfaceProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  
  const { messages, input, handleInputChange, handleSubmit, isLoading, reload, setInput } = useChat({
    api: "/api/chat",
    body: {
      moduleId: module.id,
      systemPrompt: module.systemPrompt
    },
  })

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as unknown as React.FormEvent)
    }
  }

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const downloadAsExcel = (content: string, filename: string) => {
    // Convert markdown tables to CSV format for Excel
    const lines = content.split("\n")
    let csvContent = ""
    
    lines.forEach(line => {
      if (line.includes("|")) {
        // Skip separator lines (|---|---|)
        if (line.match(/^\|[\s-:|]+\|$/)) return
        
        // Convert table row to CSV
        const cells = line.split("|").filter(cell => cell.trim())
        csvContent += cells.map(cell => `"${cell.trim()}"`).join(",") + "\n"
      }
    })
    
    if (!csvContent) {
      csvContent = content
    }
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `${filename}.csv`
    link.click()
  }

  const suggestedQuestions = [
    module.features[0] ? `How to handle ${module.features[0]}?` : "How can you help me?",
    module.features[1] ? `Explain ${module.features[1]} requirements` : "What are the key regulations?",
    "What are the latest updates?",
    "Common mistakes to avoid?"
  ]

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Chat Messages */}
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.length === 0 ? (
            <div className="py-12">
              {/* Welcome Message */}
              <div className="text-center mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${module.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">{module.name}</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {module.description}. Ask me anything about {module.shortName.toLowerCase()} 
                  and I&apos;ll provide expert guidance in professional Excel format.
                </p>
              </div>

              {/* Features */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {module.features.map((feature) => (
                  <Badge key={feature} variant="secondary" className="px-3 py-1">
                    {feature}
                  </Badge>
                ))}
              </div>

              {/* Suggested Questions */}
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground text-center">Try asking:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl mx-auto">
                  {suggestedQuestions.map((question, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setInput(question)
                        inputRef.current?.focus()
                      }}
                      className="p-3 text-left text-sm bg-card hover:bg-muted border border-border rounded-xl transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center shrink-0 mt-1`}>
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                )}
                
                <div className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-3 group",
                  message.role === "user" 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-card border border-border"
                )}>
                  {message.role === "assistant" ? (
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          table: ({ children }) => (
                            <div className="overflow-x-auto my-4 rounded-lg border border-border">
                              <table className="min-w-full divide-y divide-border text-sm">
                                {children}
                              </table>
                            </div>
                          ),
                          thead: ({ children }) => (
                            <thead className="bg-muted/50">
                              {children}
                            </thead>
                          ),
                          th: ({ children }) => (
                            <th className="px-4 py-3 text-left font-semibold text-foreground border-r border-border last:border-r-0">
                              {children}
                            </th>
                          ),
                          td: ({ children }) => (
                            <td className="px-4 py-2.5 text-foreground border-r border-border last:border-r-0 whitespace-nowrap">
                              {children}
                            </td>
                          ),
                          tr: ({ children }) => (
                            <tr className="border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors">
                              {children}
                            </tr>
                          ),
                          p: ({ children }) => (
                            <p className="mb-3 last:mb-0 text-foreground leading-relaxed">{children}</p>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-semibold text-foreground">{children}</strong>
                          ),
                          ul: ({ children }) => (
                            <ul className="list-disc pl-5 mb-3 space-y-1 text-foreground">{children}</ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="list-decimal pl-5 mb-3 space-y-1 text-foreground">{children}</ol>
                          ),
                          li: ({ children }) => (
                            <li className="text-foreground">{children}</li>
                          ),
                          h1: ({ children }) => (
                            <h1 className="text-xl font-bold mb-3 text-foreground">{children}</h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="text-lg font-bold mb-2 text-foreground">{children}</h2>
                          ),
                          h3: ({ children }) => (
                            <h3 className="text-base font-semibold mb-2 text-foreground">{children}</h3>
                          ),
                          code: ({ children, className }) => {
                            const isInline = !className
                            return isInline ? (
                              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-foreground">
                                {children}
                              </code>
                            ) : (
                              <code className="block bg-muted p-3 rounded-lg text-sm font-mono overflow-x-auto">
                                {children}
                              </code>
                            )
                          },
                          blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-3">
                              {children}
                            </blockquote>
                          ),
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  )}
                  
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => copyToClipboard(message.content, message.id)}
                      >
                        {copiedId === message.id ? (
                          <Check className="w-3 h-3 mr-1" />
                        ) : (
                          <Copy className="w-3 h-3 mr-1" />
                        )}
                        {copiedId === message.id ? "Copied" : "Copy"}
                      </Button>
                      {message.content.includes("|") && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                          onClick={() => downloadAsExcel(message.content, `${module.shortName}-export`)}
                        >
                          <Download className="w-3 h-3 mr-1" />
                          Export CSV
                        </Button>
                      )}
                    </div>
                  )}
                </div>
                
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))
          )}
          
          {isLoading && (
            <div className="flex gap-3">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center shrink-0`}>
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="bg-card border border-border rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Preparing professional response...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-card/50 backdrop-blur-sm p-4">
        <form 
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            <Textarea
              ref={inputRef}
              value={input || ""}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={module.placeholder}
              className="min-h-[56px] max-h-[200px] pr-24 resize-none bg-background border-border"
              disabled={isLoading}
            />
            <div className="absolute bottom-2 right-2 flex items-center gap-2">
              {messages.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => reload()}
                  disabled={isLoading}
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              )}
              <Button
                type="submit"
                size="icon"
                className={cn(
                  "h-8 w-8 bg-gradient-to-br",
                  module.color
                )}
                disabled={!input?.trim() || isLoading}
              >
                <Send className="w-4 h-4 text-white" />
              </Button>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-2">
            Press Enter to send, Shift+Enter for new line | Responses in Excel format
          </p>
        </form>
      </div>
    </div>
  )
}
