"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/lib/auth-context"

export default function DebugAuthPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [location, setLocation] = useState("")
  const [result, setResult] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  
  const { signUp, signIn, user } = useAuth()

  const handleSignUp = async () => {
    setIsLoading(true)
    setResult("")
    try {
      console.log("=== SIGN UP DEBUG ===")
      console.log("Email:", email)
      console.log("Password length:", password.length)
      console.log("Name:", name)
      
      const result = await signUp(name, email, password, company, location)
      
      console.log("Sign up result:", result)
      setResult(`Sign up ${result.success ? 'SUCCESS' : 'FAILED'}: ${result.message || 'No message'}`)
    } catch (error: any) {
      console.error("Sign up error:", error)
      setResult(`Sign up ERROR: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignIn = async () => {
    setIsLoading(true)
    setResult("")
    try {
      console.log("=== SIGN IN DEBUG ===")
      console.log("Email:", email)
      console.log("Password length:", password.length)
      
      const result = await signIn(email, password)
      
      console.log("Sign in result:", result)
      setResult(`Sign in ${result.success ? 'SUCCESS' : 'FAILED'}: ${result.message || 'No message'}`)
    } catch (error: any) {
      console.error("Sign in error:", error)
      setResult(`Sign in ERROR: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container max-w-2xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Authentication Debug Tool</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {user && (
            <Alert>
              <AlertDescription>
                Currently signed in as: {user.email} (ID: {user.id})
              </AlertDescription>
            </Alert>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="test@example.com"
              />
            </div>
            
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password123"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Inc"
              />
            </div>
            
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="New York, NY"
              />
            </div>
          </div>
          
          <div className="flex gap-4">
            <Button 
              onClick={handleSignUp} 
              disabled={isLoading || !email || !password || !name}
              variant="default"
            >
              {isLoading ? "Loading..." : "Test Sign Up"}
            </Button>
            
            <Button 
              onClick={handleSignIn} 
              disabled={isLoading || !email || !password}
              variant="secondary"
            >
              {isLoading ? "Loading..." : "Test Sign In"}
            </Button>
          </div>
          
          {result && (
            <Alert>
              <AlertDescription className="whitespace-pre-wrap font-mono text-sm">
                {result}
              </AlertDescription>
            </Alert>
          )}
          
          <div className="text-xs text-muted-foreground">
            <p><strong>Instructions:</strong></p>
            <p>1. Fill in email, password, and name</p>
            <p>2. Click "Test Sign Up" to create an account</p>
            <p>3. After successful sign up, try "Test Sign In" with the same credentials</p>
            <p>4. Check browser console for detailed logs</p>
            <p>5. Password must be 8-30 characters for your app</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
