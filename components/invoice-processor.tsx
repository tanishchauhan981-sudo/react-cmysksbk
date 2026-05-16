"use client"

import { useState, useRef, useCallback } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { 
  Upload, 
  FileImage, 
  Loader2, 
  X, 
  Download,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ProcessedData {
  success: boolean
  data?: string
  error?: string
}

export function InvoiceProcessor() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [result, setResult] = useState<ProcessedData | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((selectedFile: File) => {
    if (selectedFile && selectedFile.type.startsWith("image/") || selectedFile.type === "application/pdf") {
      setFile(selectedFile)
      setResult(null)
      
      if (selectedFile.type.startsWith("image/")) {
        const reader = new FileReader()
        reader.onload = (e) => setPreview(e.target?.result as string)
        reader.readAsDataURL(selectedFile)
      } else {
        setPreview(null)
      }
    }
  }, [])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [handleFile])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }, [handleFile])

  const processInvoice = async () => {
    if (!file) return
    
    setIsProcessing(true)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("invoice", file)

      const response = await fetch("/api/process-invoice", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({ success: false, error: "Failed to process invoice. Please try again." })
    } finally {
      setIsProcessing(false)
    }
  }

  const clearFile = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  const downloadAsCSV = (content: string) => {
    const lines = content.split("\n")
    let csvContent = ""
    let currentSection = ""
    
    lines.forEach(line => {
      if (line.startsWith("## ")) {
        if (csvContent) csvContent += "\n"
        csvContent += line.replace("## ", "").replace(/[📄📦📝📊🧾📌]/g, "").trim() + "\n"
        currentSection = line
      } else if (line.includes("|")) {
        if (line.match(/^\|[\s-:|]+\|$/)) return
        const cells = line.split("|").filter(cell => cell.trim())
        csvContent += cells.map(cell => `"${cell.trim()}"`).join(",") + "\n"
      }
    })
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `invoice-processed-${Date.now()}.csv`
    link.click()
  }

  return (
    <div className="h-full flex flex-col bg-background overflow-auto">
      <div className="max-w-5xl mx-auto w-full p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto shadow-lg">
            <FileSpreadsheet className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Invoice Processor</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Upload an invoice and AI will automatically extract data, create journal entries, 
            update ledgers, and calculate GST
          </p>
        </div>

        {/* Upload Area */}
        <div
          className={cn(
            "border-2 border-dashed rounded-xl p-8 text-center transition-all",
            dragActive ? "border-primary bg-primary/5" : "border-border",
            file ? "border-solid bg-card" : "hover:border-primary/50"
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*,.pdf"
            onChange={handleChange}
            className="hidden"
            id="invoice-upload"
          />
          
          {!file ? (
            <label htmlFor="invoice-upload" className="cursor-pointer block">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    Drop invoice here or click to upload
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Supports JPG, PNG, PDF formats
                  </p>
                </div>
              </div>
            </label>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {preview ? (
                  <img 
                    src={preview} 
                    alt="Invoice preview" 
                    className="w-20 h-20 object-cover rounded-lg border border-border"
                  />
                ) : (
                  <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                    <FileImage className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}
                <div className="text-left">
                  <p className="font-medium text-foreground truncate max-w-[200px]">
                    {file.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={clearFile}
                  disabled={isProcessing}
                >
                  <X className="w-4 h-4" />
                </Button>
                <Button
                  onClick={processInvoice}
                  disabled={isProcessing}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <FileSpreadsheet className="w-4 h-4 mr-2" />
                      Process Invoice
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Processing Status */}
        {isProcessing && (
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Processing Invoice...</p>
                <p className="text-sm text-muted-foreground">
                  AI is reading invoice, extracting data, creating entries...
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Reading invoice data
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating journal entry
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-4 h-4" />
                Updating ledgers
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-4 h-4" />
                Calculating GST
              </div>
            </div>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            {result.success && result.data ? (
              <>
                <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium text-foreground">Invoice Processed Successfully</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadAsCSV(result.data!)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export to Excel
                  </Button>
                </div>
                <div className="p-6 prose prose-sm dark:prose-invert max-w-none">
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
                        <th className="px-4 py-3 text-left font-semibold text-foreground border-r border-border last:border-r-0 whitespace-nowrap">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="px-4 py-2.5 text-foreground border-r border-border last:border-r-0">
                          {children}
                        </td>
                      ),
                      tr: ({ children }) => (
                        <tr className="border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors">
                          {children}
                        </tr>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-lg font-bold mt-6 mb-3 text-foreground flex items-center gap-2">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-base font-semibold mt-4 mb-2 text-foreground">
                          {children}
                        </h3>
                      ),
                      p: ({ children }) => (
                        <p className="mb-3 text-foreground">{children}</p>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc pl-5 mb-3 space-y-1 text-foreground">{children}</ul>
                      ),
                      li: ({ children }) => (
                        <li className="text-foreground">{children}</li>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-foreground">{children}</strong>
                      ),
                    }}
                  >
                    {result.data}
                  </ReactMarkdown>
                </div>
              </>
            ) : (
              <div className="p-6">
                <div className="flex items-center gap-3 text-destructive">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">{result.error || "Failed to process invoice"}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Features */}
        {!file && !result && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            {[
              { icon: "📄", title: "Extract Data", desc: "Reads all invoice details" },
              { icon: "📝", title: "Journal Entry", desc: "Creates proper debit/credit" },
              { icon: "📊", title: "Ledger Update", desc: "Updates all accounts" },
              { icon: "🧾", title: "GST Calculation", desc: "CGST, SGST, IGST" },
            ].map((feature) => (
              <div key={feature.title} className="bg-card border border-border rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">{feature.icon}</div>
                <h3 className="font-medium text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
