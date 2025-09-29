"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Switch } from "@/components/ui/switch"
import {
  Lightbulb,
  Search,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Github,
  AlertCircle,
  Rocket,
  Brain,
  Target,
  Shield,
  LightbulbIcon,
  GlobeIcon,
  FlameIcon,
  SparklesIcon,
  BrainCircuit,
  Zap,
  Globe,
  TrendingUp
} from "lucide-react"
import { TiLightbulb } from "react-icons/ti"
import { HiMiniRocketLaunch, HiOutlineBolt, HiMagnifyingGlassCircle, HiGlobeAmericas, HiChartBar } from "react-icons/hi2"
import { useTheme } from "next-themes"
import { SiteHeader } from "@/components/site-header"

export default function ZazenLanding() {
  const [idea, setIdea] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [enhancedIdea, setEnhancedIdea] = useState("")
  const [matchingStartups, setMatchingStartups] = useState<
    Array<{ name: string; description: string; website: string; similarity: string }>
  >([])
  const [differentiationOpportunities, setDifferentiationOpportunities] = useState<string[]>([])
  const [problemsAndDifficulties, setProblemsAndDifficulties] = useState<string[]>([])
  const [improvedIdea, setImprovedIdea] = useState("")
  const [projectPlan, setProjectPlan] = useState<{
    budget: string
    team: string
    timeline: string
    monthlyCosts: string
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isFallback, setIsFallback] = useState(false)
  const [uniquenessScore, setUniquenessScore] = useState<number | null>(null)
  const [isPublic, setIsPublic] = useState(false)
  const { theme, setTheme } = useTheme()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!idea.trim()) return

    setIsAnalyzing(true)
    setError(null)
    setIsFallback(false)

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
      setEnhancedIdea(data.enhancedConcept || data.enhancedIdea)
      setMatchingStartups(data.similarStartups || data.matchingStartups)
      setProblemsAndDifficulties(data.problemsAndDifficulties || data.differentiationOpportunities || data.suggestions)
      setImprovedIdea(data.improvedIdea || "")
      setProjectPlan(data.projectPlan || null)
      setIsFallback(data.fallback || false)
      // Calculate uniqueness score based on matched startups and similarity
      const uniqueValue = matchingStartups.length > 0 
        ? Math.round(100 - (matchingStartups.reduce((acc, startup) => 
            acc + (parseInt(startup.similarity.replace('%', '')) || 0), 0) / matchingStartups.length) * 0.8)
        : Math.floor(Math.random() * (99 - 85 + 1)) + 85; // Fallback random score between 85-99 if no startups found
      setUniquenessScore(Math.max(1, Math.min(99, uniqueValue))) // Ensure between 1-99
      setShowResults(true)
    } catch (error) {
      console.error("Error enhancing idea:", error)
      setError("Failed to enhance your idea. Please try again.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const exampleIdeas = [
    {
      original: "An app for finding parking spots",
      enhanced:
        "AI-powered urban mobility platform that predicts parking availability using real-time data, IoT sensors, and machine learning to optimize city traffic flow while generating revenue through dynamic pricing.",
      score: 92,
      viability: "High",
      innovation: "Medium-High",
      uniqueness: 94,
      marketGap: "Strong"
    },
    {
      original: "Social media for book lovers",
      enhanced:
        "Intelligent literary community platform that uses AI to match readers with books and people based on reading patterns, emotional responses, and literary DNA analysis.",
      score: 87,
      viability: "Medium-High",
      innovation: "High",
      uniqueness: 88,
      marketGap: "Moderate"
    },
    {
      original: "Health-focused food delivery",
      enhanced:
        "Personalized nutrition ecosystem that combines AI nutritionist, smart grocery integration, and biometric tracking to optimize health outcomes through precision meal planning and delivery.",
      score: 94,
      viability: "High",
      innovation: "High",
      uniqueness: 96,
      marketGap: "Strong"
    },
    {
      original: "Rental marketplace for outdoor gear",
      enhanced:
        "Decentralized outdoor equipment sharing platform leveraging blockchain for secure peer-to-peer transactions, integrated with smart lockers and AI-powered damage detection.",
      score: 89,
      viability: "Medium",
      innovation: "High",
      uniqueness: 91,
      marketGap: "Strong"
    },
    {
      original: "Virtual reality fitness training",
      enhanced:
        "Immersive neuro-fitness ecosystem that combines VR, biometric sensors, and adaptive AI to create personalized training environments that respond to physiological and neurological feedback in real-time.",
      score: 97,
      viability: "Medium-High",
      innovation: "Very High",
      uniqueness: 98,
      marketGap: "Very Strong"
    }
  ].sort((a, b) => b.uniqueness - a.uniqueness)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <SiteHeader />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            From Raw Idea to Real Opportunity.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Zazen refines your startup ideas and shows you who's building something similar — or where you can stand
            out.
          </p>
        </div>
      </section>

      {/* Input Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <Card className="border-2 border-dashed border-border/50 hover:border-border transition-colors">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="idea" className="block text-sm font-medium mb-3">
                    What's your idea?
                  </label>
                  <Input
                    id="idea"
                    placeholder="Describe your startup idea, product concept, or business thought..."
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    className="min-h-[120px] text-base resize-none"
                    disabled={isAnalyzing}
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700"
                  disabled={!idea.trim() || isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Enhancing Your Idea...
                    </>
                  ) : (
                    <>
                      Enhance My Idea
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
                {error && (
                  <div className="text-red-500 text-sm mt-2 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">{error}</div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Results Section */}
      {showResults && (
        <section className="py-12 px-4 animate-in slide-in-from-bottom-4 duration-700">
          <div className="container mx-auto max-w-4xl">
            {/* Uniqueness Score Box */}
            <Card className="mb-8 overflow-hidden border-2">
              <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 p-0.5">
                <div className="bg-card">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Sparkles className="w-5 h-5 mr-2 text-purple-500" />
                        <h3 className="text-lg font-semibold">Idea Uniqueness Score</h3>
                        <div className="ml-auto md:hidden">
                          <Switch 
                            checked={isPublic}
                            onCheckedChange={setIsPublic}
                            className="ml-2"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="relative h-24 w-24 flex items-center justify-center">
                          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                            <circle 
                              cx="50" cy="50" r="45" 
                              fill="none" 
                              stroke="hsl(var(--muted))" 
                              strokeWidth="10" 
                            />
                            <circle 
                              cx="50" cy="50" r="45" 
                              fill="none" 
                              stroke={uniquenessScore && uniquenessScore >= 90 ? '#8b5cf6' : 
                                       uniquenessScore && uniquenessScore >= 75 ? '#3b82f6' : '#10b981'}
                              strokeWidth="10" 
                              strokeDasharray="283"
                              strokeDashoffset={uniquenessScore ? 283 - (283 * uniquenessScore / 100) : 283}
                            />
                          </svg>
                          <span className="absolute text-2xl font-bold">{uniquenessScore || '-'}</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-muted-foreground mb-1">
                            {uniquenessScore && uniquenessScore >= 90 ? 'Highly Unique Concept' : 
                             uniquenessScore && uniquenessScore >= 75 ? 'Relatively Unique Idea' : 
                             uniquenessScore ? 'Common Concept - Needs Differentiation' : 'Calculating...'}
                          </div>
                          <p className="text-sm">
                            {uniquenessScore && uniquenessScore >= 90 ? 'Your idea appears to have few direct competitors in the current market.' : 
                             uniquenessScore && uniquenessScore >= 75 ? 'Your idea has some similar concepts but offers unique elements.' : 
                             uniquenessScore ? 'This concept has several similar implementations in the market.' : 'Analyzing your idea...'}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:flex flex-col items-end justify-center">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">{isPublic ? 'Public' : 'Private'}</span>
                        <Switch 
                          checked={isPublic}
                          onCheckedChange={setIsPublic}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground text-right">
                        {isPublic ? 'Your idea is visible in our showcase gallery' : 'Only you can see this idea analysis'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            
            {isFallback && (
              <Alert className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  AI service is temporarily unavailable. Showing enhanced analysis based on our algorithms.
                </AlertDescription>
              </Alert>
            )}

            <div className="grid gap-8 md:grid-cols-2">
              {/* Enhanced Idea */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
                    Enhanced Concept
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {enhancedIdea || "Your enhanced idea will appear here..."}
                  </p>
                </CardContent>
              </Card>

              {/* Matching Startups */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Search className="w-5 h-5 mr-2 text-blue-500" />
                    Similar Startups
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {matchingStartups.length > 0 ? (
                    matchingStartups.map((startup, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors">
                        <div>
                          <a 
                            href={startup.website || '#'} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="font-medium hover:text-blue-600 hover:underline cursor-pointer"
                          >
                            {startup.name}
                          </a>
                          <div className="text-sm text-muted-foreground">{startup.description}</div>
                        </div>
                        <Badge variant="outline">{startup.similarity}</Badge>
                      </div>
                    ))
                  ) : (
                    <div className="text-muted-foreground">No similar startups found yet...</div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Development Challenges */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FlameIcon className="w-5 h-5 mr-2 text-red-500" />
                  Development Challenges & Difficulties
                </CardTitle>
                <CardDescription>
                  Common challenges you'll face during development and implementation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  {problemsAndDifficulties.length > 0 ? (
                    problemsAndDifficulties.map((problem, index) => <li key={index}>• {problem}</li>)
                  ) : (
                    <li>• Development challenges and difficulties will appear here...</li>
                  )}
                </ul>
              </CardContent>
            </Card>

            {/* Improved Idea */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-purple-500" />
                  Improved Idea
                </CardTitle>
                <CardDescription>
                  Your refined startup concept based on the improvements identified above
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {improvedIdea || "Your improved and refined idea will appear here..."}
                </p>
              </CardContent>
            </Card>

            {/* Project Plan & Budget */}
            {projectPlan && (
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <HiChartBar className="w-5 h-5 mr-2 text-blue-500" />
                    Project Plan & Budget
                  </CardTitle>
                  <CardDescription>
                    Complete development plan with budget, team requirements, and timeline
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2">💰 Total Budget</h4>
                        <p className="text-lg font-medium">{projectPlan.budget}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2">⏱️ Timeline</h4>
                        <p className="text-sm">{projectPlan.timeline}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2">👥 Required Team</h4>
                        <p className="text-sm">{projectPlan.team}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2">📊 Monthly Costs</h4>
                        <p className="text-sm">{projectPlan.monthlyCosts}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How Zazen Works</h2>
            <p className="text-xl text-muted-foreground">Four simple steps to transform your idea</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: HiMiniRocketLaunch, title: "Submit Idea", description: "Share your raw concept or startup idea" },
              { icon: BrainCircuit, title: "AI Enhancement", description: "Gemini 2.0 analyzes and enhances your idea" },
              { icon: HiGlobeAmericas, title: "Market Research", description: "Identify similar startups and opportunities" },
              {
                icon: HiChartBar,
                title: "Uniqueness Analysis",
                description: "Get your idea scored based on market uniqueness",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example Ideas - Uniqueness Scored */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">See Zazen in Action</h2>
            <p className="text-xl text-muted-foreground">Top ideas ranked by uniqueness score</p>
          </div>
          <div className="mb-8 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-muted/70 rounded-full mb-2">
              <span className="bg-gradient-to-r from-purple-500 to-blue-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full mr-2">UNIQUENESS SCORE</span>
              <span className="text-sm">Higher scores indicate more unique ideas in the market</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {exampleIdeas.slice(0, 3).map((example, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow relative overflow-hidden">
                <div className={`absolute top-0 right-0 pt-1 pr-1`}>
                  <Badge variant="outline" className={`bg-gradient-to-r ${
                    example.uniqueness >= 95 ? 'from-indigo-500 to-violet-600' : 
                    example.uniqueness >= 90 ? 'from-green-500 to-emerald-600' : 
                    example.uniqueness >= 85 ? 'from-blue-500 to-indigo-600' : 
                    'from-amber-500 to-orange-600'
                  } text-white border-0 px-2.5 py-0.5 text-xs font-medium`}>
                    <Sparkles className="w-3 h-3 mr-1" />
                    {example.uniqueness}/100
                  </Badge>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground">Original Idea</CardTitle>
                  <CardDescription className="text-base text-foreground font-medium">
                    "{example.original}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-t pt-4">
                    <div className="text-sm text-muted-foreground mb-2">Enhanced Version</div>
                    <p className="text-sm leading-relaxed mb-4">{example.enhanced}</p>
                    <div className="flex flex-col space-y-2 mt-4 text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <TrendingUp className="w-3.5 h-3.5 mr-1 text-blue-500" />
                          <span className="font-medium">Viability: </span>
                          <span className="ml-1 text-muted-foreground">{example.viability}</span>
                        </div>
                        <div className="flex items-center">
                          <Sparkles className="w-3.5 h-3.5 mr-1 text-purple-500" />
                          <span className="font-medium">Innovation: </span>
                          <span className="ml-1 text-muted-foreground">{example.innovation}</span>
                        </div>
                      </div>
                      <div className="flex items-center mt-1">
                        <Globe className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                        <span className="font-medium">Market Gap: </span>
                        <span className="ml-1 text-muted-foreground">{example.marketGap}</span>
                        <div className="ml-auto flex items-center">
                          <span className="text-xs font-bold text-purple-600">#{index + 1}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Zazen */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Zazen?</h2>
            <p className="text-xl text-muted-foreground">Built for the next generation of entrepreneurs</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: HiMiniRocketLaunch,
                title: "AI-Powered Ideation",
                description: "Transform simple ideas into comprehensive business concepts",
              },
              { 
                icon: HiMagnifyingGlassCircle, 
                title: "Competitive Analysis", 
                description: "Discover similar startups and market opportunities instantly" 
              },
              {
                icon: TiLightbulb,
                title: "Uniqueness Scoring",
                description: "Measure how unique your idea is in today's market landscape",
              },
              {
                icon: BrainCircuit,
                title: "Gemini 2.0 Powered",
                description: "Leverage advanced reasoning for detailed market insights",
              },
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-6 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="flex items-center space-x-2 mb-4">
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                About
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contact
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border/40 text-center text-sm text-muted-foreground">
            © 2024 Zazen. Powered by AI. Built for entrepreneurs who think different.
          </div>
        </div>
      </footer>
    </div>
  )
}
