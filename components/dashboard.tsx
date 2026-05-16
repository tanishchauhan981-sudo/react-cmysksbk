"use client"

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
  Sparkles,
  ArrowRight,
  Zap,
  Shield,
  Brain
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const iconMap: Record<string, React.ElementType> = {
  "receipt": Receipt,
  "landmark": Landmark,
  "search": Search,
  "calculator": Calculator,
  "file-text": FileText,
  "trending-up": TrendingUp,
  "shield-check": ShieldCheck,
  "book-open": BookOpen,
}

interface DashboardProps {
  modules: AIModule[]
  onSelectModule: (module: AIModule) => void
}

export function Dashboard({ modules, onSelectModule }: DashboardProps) {
  return (
    <div className="h-full overflow-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="outline" className="border-primary/30 text-primary bg-primary/10">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Your Complete CMA
            <br />
            <span className="text-primary">Intelligence Suite</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl text-pretty">
            Transform your financial management with specialized AI assistants for every CMA domain. 
            Get expert guidance on GST, Tax, Audit, Costing, and more.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <Card className="bg-card border-border">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">8</p>
                <p className="text-sm text-muted-foreground">AI Assistants</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">Instant</p>
                <p className="text-sm text-muted-foreground">Responses</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">100%</p>
                <p className="text-sm text-muted-foreground">Compliance Focused</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Modules Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-6">Select an AI Assistant</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {modules.map((module) => {
              const Icon = iconMap[module.icon] || Sparkles
              
              return (
                <Card 
                  key={module.id}
                  className="bg-card border-border hover:border-primary/50 transition-all cursor-pointer group hover:shadow-lg hover:shadow-primary/5"
                  onClick={() => onSelectModule(module)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all transform translate-x-0 group-hover:translate-x-1" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{module.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {module.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {module.features.slice(0, 2).map((feature) => (
                        <Badge 
                          key={feature} 
                          variant="secondary" 
                          className="text-[10px] font-medium"
                        >
                          {feature}
                        </Badge>
                      ))}
                      {module.features.length > 2 && (
                        <Badge 
                          variant="secondary" 
                          className="text-[10px] font-medium"
                        >
                          +{module.features.length - 2}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Smart Context Understanding</h3>
              <p className="text-sm text-muted-foreground">
                Each AI assistant understands the context of Indian financial regulations, 
                providing accurate guidance for GST, Income Tax, Companies Act, and more.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/20">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Real-time Assistance</h3>
              <p className="text-sm text-muted-foreground">
                Get instant answers to complex financial queries, calculations, 
                and compliance requirements without waiting.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
