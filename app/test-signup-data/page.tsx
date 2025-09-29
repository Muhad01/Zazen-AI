"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SiteHeader } from "@/components/site-header"
import { useAuth } from "@/lib/auth-context"
import { getUserProfile } from "@/lib/firestore"
import { auth } from "@/lib/firebase"
import { Loader2, UserPlus, Search } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function TestSignUpDataPage() {
  const { signUp } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [testData, setTestData] = useState({
    name: "John Doe",
    email: `test${Date.now()}@example.com`,
    password: "password123",
    company: "Acme Corporation",
    location: "New York, NY"
  })
  const [createdUserId, setCreatedUserId] = useState<string | null>(null)
  const [retrievedProfile, setRetrievedProfile] = useState<any>(null)

  const handleTestSignUp = async () => {
    setIsLoading(true)
    setCreatedUserId(null)
    setRetrievedProfile(null)

    try {
      console.log("Testing sign-up with data:", {
        name: testData.name,
        email: testData.email,
        company: testData.company,
        location: testData.location
      })

      const result = await signUp(
        testData.name,
        testData.email,
        testData.password,
        testData.company,
        testData.location
      )

      if (result.success) {
        toast({
          title: "Test Sign-Up Successful!",
          description: "User account created and data stored in Firebase.",
        })
        
        // Wait a moment for the auth state to update
        setTimeout(() => {
          const currentUser = auth.currentUser
          if (currentUser) {
            setCreatedUserId(currentUser.uid)
          }
        }, 2000)
      } else {
        toast({
          title: "Sign-Up Failed",
          description: result.message || "Unknown error occurred",
          variant: "destructive",
        })
      }
    } catch (error: any) {
      console.error("Test sign-up error:", error)
      toast({
        title: "Error",
        description: error.message || "Test sign-up failed",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRetrieveProfile = async () => {
    if (!createdUserId) {
      toast({
        title: "No User ID",
        description: "Please create a test user first",
        variant: "destructive",
      })
      return
    }

    setIsSearching(true)
    try {
      console.log("Retrieving profile for user:", createdUserId)
      const profile = await getUserProfile(createdUserId)
      
      if (profile) {
        setRetrievedProfile(profile)
        console.log("Retrieved profile:", profile)
        toast({
          title: "Profile Retrieved!",
          description: "Successfully fetched user profile from Firebase.",
        })
      } else {
        toast({
          title: "Profile Not Found",
          description: "No profile data found in Firebase",
          variant: "destructive",
        })
      }
    } catch (error: any) {
      console.error("Error retrieving profile:", error)
      toast({
        title: "Retrieval Failed",
        description: error.message || "Failed to retrieve profile",
        variant: "destructive",
      })
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Test Sign-Up Data Storage</h1>
          <p className="text-muted-foreground mt-2">
            Verify that sign-up data is correctly stored in Firebase Firestore
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Test Data Input */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                Test Sign-Up Data
              </CardTitle>
              <CardDescription>Configure test user data for sign-up</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="test-name">Full Name</Label>
                <Input
                  id="test-name"
                  value={testData.name}
                  onChange={(e) => setTestData({ ...testData, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-email">Email</Label>
                <Input
                  id="test-email"
                  type="email"
                  value={testData.email}
                  onChange={(e) => setTestData({ ...testData, email: e.target.value })}
                  placeholder="test@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-password">Password</Label>
                <Input
                  id="test-password"
                  type="password"
                  value={testData.password}
                  onChange={(e) => setTestData({ ...testData, password: e.target.value })}
                  placeholder="password123"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-company">Company Name</Label>
                <Input
                  id="test-company"
                  value={testData.company}
                  onChange={(e) => setTestData({ ...testData, company: e.target.value })}
                  placeholder="Acme Corporation"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-location">Location</Label>
                <Input
                  id="test-location"
                  value={testData.location}
                  onChange={(e) => setTestData({ ...testData, location: e.target.value })}
                  placeholder="New York, NY"
                />
              </div>
              
              <div className="pt-4 space-y-2">
                <Button 
                  onClick={handleTestSignUp} 
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating Test User...
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Create Test User
                    </>
                  )}
                </Button>
                
                {createdUserId && (
                  <Button 
                    onClick={handleRetrieveProfile} 
                    disabled={isSearching}
                    variant="outline"
                    className="w-full"
                  >
                    {isSearching ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Retrieving Profile...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 mr-2" />
                        Retrieve Profile Data
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader>
              <CardTitle>Test Results</CardTitle>
              <CardDescription>Sign-up and data storage results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {createdUserId && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800">✅ User Created Successfully</h4>
                  <p className="text-sm text-green-600 mt-1">
                    User ID: <code className="bg-green-100 px-1 rounded">{createdUserId}</code>
                  </p>
                </div>
              )}

              {retrievedProfile && (
                <div className="space-y-2">
                  <h4 className="font-medium">📋 Retrieved Profile Data:</h4>
                  <div className="bg-muted p-4 rounded text-sm">
                    <div><strong>Name:</strong> {retrievedProfile.name}</div>
                    <div><strong>Email:</strong> {retrievedProfile.email}</div>
                    <div><strong>Company:</strong> {retrievedProfile.company}</div>
                    <div><strong>Location:</strong> {retrievedProfile.location}</div>
                    <div><strong>Created:</strong> {retrievedProfile.createdAt?.toLocaleString()}</div>
                    <div><strong>Updated:</strong> {retrievedProfile.updatedAt?.toLocaleString()}</div>
                  </div>
                </div>
              )}

              {retrievedProfile && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-800">✅ Data Verification</h4>
                  <div className="text-sm text-blue-600 mt-2 space-y-1">
                    <div>✓ Name stored: {retrievedProfile.name === testData.name ? '✅' : '❌'}</div>
                    <div>✓ Email stored: {retrievedProfile.email === testData.email ? '✅' : '❌'}</div>
                    <div>✓ Company stored: {retrievedProfile.company === testData.company ? '✅' : '❌'}</div>
                    <div>✓ Location stored: {retrievedProfile.location === testData.location ? '✅' : '❌'}</div>
                    <div>✓ Password NOT stored: {!retrievedProfile.password ? '✅' : '❌'}</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Fill in the test data above (email will be auto-generated with timestamp)</li>
              <li>Click "Create Test User" to test the sign-up process</li>
              <li>Once successful, click "Retrieve Profile Data" to verify the data was stored</li>
              <li>Check the verification section to confirm all data except password was stored</li>
              <li>Check your Firebase console to see the data in the "users" collection</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
