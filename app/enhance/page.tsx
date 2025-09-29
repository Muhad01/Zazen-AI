"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { Lightbulb, Search, AlertTriangle, CheckCircle, Loader2, Sparkles, TrendingUp } from "lucide-react"

interface SimilarStartup {
  name: string
  description: string
  website: string
  similarity: string
}

interface EnhancementResult {
  enhancedConcept: string
  similarStartups: SimilarStartup[]
  problemsAndDifficulties: string[]
  improvedIdea: string
  projectPlan: {
    budget: string
    team: string
    timeline: string
    monthlyCosts: string
  }
  fallback?: boolean
}

export default function EnhanceIdeaPage() {
  const [idea, setIdea] = useState("")
  const [result, setResult] = useState<EnhancementResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleEnhanceIdea = async () => {
    if (!idea.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/enhance-idea", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea: idea.trim() }),
      })

      if (!response.ok) {
        throw new Error("Failed to enhance idea")
      }

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("Error enhancing idea:", error)
      // Show error state or fallback
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-4">Enhance Your Startup Idea</h1>
            <p className="text-muted-foreground text-lg">
              Get AI-powered insights, find similar startups, and discover differentiation opportunities
            </p>
          </div>

          {/* Input Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Your Startup Idea
              </CardTitle>
              <CardDescription>
                Describe your startup idea and we'll enhance it with AI-powered insights
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Describe your startup idea here... (e.g., A social platform for sharing local community resources)"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                className="min-h-[120px]"
              />
              <Button 
                onClick={handleEnhanceIdea} 
                disabled={!idea.trim() || isLoading}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing ...
                  </>
                ) : (
                  "Enhance Idea with AI"
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          {result && (
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Enhanced Concept */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    Enhanced Concept
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {result.enhancedConcept}
                  </p>
                  {result.fallback && (
                    <Badge variant="outline" className="mt-4">
                      Fallback Response
                    </Badge>
                  )}
                </CardContent>
              </Card>

              {/* Similar Startups */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5 text-blue-500" />
                    Similar Startups
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result.similarStartups.map((startup, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-1">
                        <a 
                          href={startup.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-semibold hover:text-blue-600 hover:underline cursor-pointer"
                        >
                          {startup.name}
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">
                          {startup.description}
                        </p>
                      </div>
                      <Badge variant="secondary" className="ml-4">
                        {startup.similarity}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Problems & Difficulties */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    Development Challenges & Difficulties
                  </CardTitle>
                  <CardDescription>
                    Common challenges you'll face during development and implementation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.problemsAndDifficulties.map((problem, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm leading-relaxed">{problem}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>              </Card>              {/* Improved Idea */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    Your Improved Idea
                  </CardTitle>
                  <CardDescription>
                    A refined version of your startup concept incorporating the improvements identified above
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border-l-4 border-purple-500">
                    <p className="text-foreground leading-relaxed font-medium">
                      {result.improvedIdea || "Your refined and improved idea will appear here..."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Project Plan & Budget */}
              {result.projectPlan && (
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-500" />
                      Project Plan & Budget Estimate
                    </CardTitle>
                    <CardDescription>
                      Complete development roadmap with budget, team requirements, and timeline breakdown
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <h4 className="font-semibold text-sm text-blue-700 dark:text-blue-300 mb-2">💰 Total Budget Range</h4>
                          <p className="text-lg font-bold text-blue-900 dark:text-blue-100">{result.projectPlan.budget}</p>
                        </div>
                        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <h4 className="font-semibold text-sm text-green-700 dark:text-green-300 mb-2">⏱️ Development Timeline</h4>
                          <p className="text-sm text-green-900 dark:text-green-100">{result.projectPlan.timeline}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                          <h4 className="font-semibold text-sm text-orange-700 dark:text-orange-300 mb-2">👥 Required Team</h4>
                          <p className="text-sm text-orange-900 dark:text-orange-100">{result.projectPlan.team}</p>
                        </div>
                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <h4 className="font-semibold text-sm text-purple-700 dark:text-purple-300 mb-2">📊 Monthly Operating Costs</h4>
                          <p className="text-sm text-purple-900 dark:text-purple-100">{result.projectPlan.monthlyCosts}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
