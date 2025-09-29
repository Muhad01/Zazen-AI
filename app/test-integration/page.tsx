"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SiteHeader } from "@/components/site-header"
import { createUserProfile, getUserProfile, updateUserProfile, UserProfile } from "@/lib/firestore"
import { Loader2, Check, X, User, Database, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function TestIntegrationPage() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [testResults, setTestResults] = useState<Record<string, 'pending' | 'success' | 'error'>>({})
  const [testUserId] = useState(`test-user-${Date.now()}`)
  const [testProfile, setTestProfile] = useState<UserProfile | null>(null)
  const [formData, setFormData] = useState({
    name: "Test User",
    email: "test@example.com",
    company: "Test Company",
    location: "Test Location"
  })

  const updateTestResult = (test: string, result: 'success' | 'error') => {
    setTestResults(prev => ({ ...prev, [test]: result }))
  }

  const runTest = async (testName: string, testFn: () => Promise<void>) => {
    setTestResults(prev => ({ ...prev, [testName]: 'pending' }))
    try {
      await testFn()
      updateTestResult(testName, 'success')
      return true
    } catch (error: any) {
      console.error(`Test ${testName} failed:`, error)
      updateTestResult(testName, 'error')
      toast({
        title: `Test Failed: ${testName}`,
        description: error.message,
        variant: "destructive",
      })
      return false
    }
  }

  const testCreateProfile = async () => {
    await runTest('create-profile', async () => {
      const result = await createUserProfile(testUserId, {
        name: formData.name,
        email: formData.email,
        company: formData.company,
        location: formData.location,
      })
      console.log('Profile created:', result)
    })
  }

  const testGetProfile = async () => {
    await runTest('get-profile', async () => {
      const profile = await getUserProfile(testUserId)
      if (!profile) {
        throw new Error('Profile not found')
      }
      setTestProfile(profile)
      console.log('Profile retrieved:', profile)
    })
  }

  const testUpdateProfile = async () => {
    await runTest('update-profile', async () => {
      const updates = {
        name: formData.name + " (Updated)",
        company: formData.company + " Inc.",
        location: formData.location + " City"
      }
      await updateUserProfile(testUserId, updates)
      console.log('Profile updated with:', updates)
    })
  }

  const testGetUpdatedProfile = async () => {
    await runTest('get-updated-profile', async () => {
      const profile = await getUserProfile(testUserId)
      if (!profile) {
        throw new Error('Updated profile not found')
      }
      setTestProfile(profile)
      console.log('Updated profile retrieved:', profile)
    })
  }
  const runAllTests = async () => {
    setIsLoading(true)
    setTestResults({})
    setTestProfile(null)

    // Run tests sequentially
    await testCreateProfile()
    await testGetProfile()
    await testUpdateProfile()
    await testGetUpdatedProfile()

    setIsLoading(false)
    
    const allPassed = Object.values(testResults).every(result => result === 'success')
    if (allPassed) {
      toast({
        title: "All Tests Passed!",
        description: "Firebase Firestore integration is working correctly.",
      })
    }
  }

  const TestResult = ({ testName, result }: { testName: string, result: 'pending' | 'success' | 'error' | undefined }) => {
    const getIcon = () => {
      switch (result) {
        case 'pending':
          return <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
        case 'success':
          return <Check className="w-4 h-4 text-green-500" />
        case 'error':
          return <X className="w-4 h-4 text-red-500" />
        default:
          return <div className="w-4 h-4 bg-gray-300 rounded-full" />
      }
    }

    const getColor = () => {
      switch (result) {
        case 'pending':
          return 'text-blue-600'
        case 'success':
          return 'text-green-600'
        case 'error':
          return 'text-red-600'
        default:
          return 'text-gray-500'
      }
    }

    return (
      <div className={`flex items-center gap-2 p-2 rounded ${getColor()}`}>
        {getIcon()}
        <span className="font-medium">{testName}</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Database className="w-8 h-8" />
            Firebase Integration Test
          </h1>
          <p className="text-muted-foreground mt-2">
            Test the complete Firebase Firestore integration for user profiles
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Test Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Test Data
              </CardTitle>
              <CardDescription>Configure the test user profile data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="test-name">Name</Label>
                <Input
                  id="test-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Test user name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-email">Email</Label>
                <Input
                  id="test-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="test@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-company">Company</Label>
                <Input
                  id="test-company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Test company"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-location">Location</Label>
                <Input
                  id="test-location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Test location"
                />
              </div>
              <div className="pt-4">
                <Button 
                  onClick={runAllTests} 
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Running Tests...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Run All Tests
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Test Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                Test Results
              </CardTitle>
              <CardDescription>Firebase Firestore operation results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <TestResult testName="Create Profile" result={testResults['create-profile']} />
              <TestResult testName="Get Profile" result={testResults['get-profile']} />
              <TestResult testName="Update Profile" result={testResults['update-profile']} />
              <TestResult testName="Get Updated Profile" result={testResults['get-updated-profile']} />
              
              <div className="pt-4 text-sm text-muted-foreground">
                Test User ID: <code className="bg-muted px-1 rounded">{testUserId}</code>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Data Display */}
        {testProfile && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Retrieved Profile Data</CardTitle>
              <CardDescription>The profile data retrieved from Firestore</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded text-sm overflow-auto">
                {JSON.stringify(testProfile, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
