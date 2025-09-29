"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { db } from "@/lib/firebase"
import { doc, setDoc, getDoc, deleteDoc } from "firebase/firestore"

export default function FirestoreTestPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'warning'>('idle')

  const addResult = (message: string) => {
    setResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`])
  }

  const testFirestore = async () => {
    setIsLoading(true)
    setResults([])
    setStatus('idle')
    
    try {
      addResult("Starting Firestore connectivity test...")
      
      // Test 1: Write a test document
      addResult("Test 1: Writing test document...")
      const testDocRef = doc(db, "test", "connectivity-test")
      
      const writeStart = Date.now()
      await Promise.race([
        setDoc(testDocRef, { 
          message: "Firestore connectivity test",
          timestamp: new Date(),
          random: Math.random()
        }),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Write timeout after 10 seconds')), 10000)
        )
      ])
      const writeTime = Date.now() - writeStart
      addResult(`✅ Write successful in ${writeTime}ms`)
      
      // Test 2: Read the document back
      addResult("Test 2: Reading test document...")
      const readStart = Date.now()
      const docSnap = await Promise.race([
        getDoc(testDocRef),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Read timeout after 10 seconds')), 10000)
        )
      ]) as any
      const readTime = Date.now() - readStart
      
      if (docSnap.exists()) {
        addResult(`✅ Read successful in ${readTime}ms`)
        addResult(`📄 Document data: ${JSON.stringify(docSnap.data(), null, 2)}`)
      } else {
        addResult("⚠️ Document doesn't exist after write")
        setStatus('warning')
      }
      
      // Test 3: Delete the test document
      addResult("Test 3: Cleaning up test document...")
      const deleteStart = Date.now()
      await Promise.race([
        deleteDoc(testDocRef),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Delete timeout after 10 seconds')), 10000)
        )
      ])
      const deleteTime = Date.now() - deleteStart
      addResult(`✅ Delete successful in ${deleteTime}ms`)
      
      addResult("🎉 All Firestore tests passed!")
      if (status !== 'warning') {
        setStatus('success')
      }
      
    } catch (error: any) {
      addResult(`❌ Test failed: ${error.message}`)
      setStatus('error')
      
      // Additional diagnostics
      if (error.message.includes('timeout')) {
        addResult("🔍 Diagnosis: Firestore operations are timing out")
        addResult("💡 Possible causes:")
        addResult("   - Slow internet connection")
        addResult("   - Firestore security rules blocking access")
        addResult("   - Firebase project configuration issues")
        addResult("   - Network firewall blocking Firestore")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'error': return <XCircle className="h-5 w-5 text-red-500" />
      case 'warning': return <AlertCircle className="h-5 w-5 text-yellow-500" />
      default: return null
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'success': return 'border-green-500 bg-green-50 dark:bg-green-950'
      case 'error': return 'border-red-500 bg-red-50 dark:bg-red-950'
      case 'warning': return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950'
      default: return ''
    }
  }

  return (
    <div className="container max-w-4xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Firestore Connectivity Test
            {getStatusIcon()}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button 
              onClick={testFirestore}
              disabled={isLoading}
              className="flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Testing...
                </>
              ) : (
                'Run Firestore Test'
              )}
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => { setResults([]); setStatus('idle') }}
              disabled={isLoading}
            >
              Clear Results
            </Button>
          </div>

          {results.length > 0 && (
            <Alert className={getStatusColor()}>
              <AlertDescription>
                <div className="space-y-1">
                  <strong>Test Results:</strong>
                  <pre className="whitespace-pre-wrap font-mono text-xs bg-background/50 p-2 rounded border max-h-96 overflow-y-auto">
                    {results.join('\n')}
                  </pre>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="text-sm text-muted-foreground">
            <p><strong>What this test does:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Tests writing to Firestore with 10-second timeout</li>
              <li>Tests reading from Firestore with 10-second timeout</li>
              <li>Tests deleting from Firestore with 10-second timeout</li>
              <li>Measures response times for each operation</li>
              <li>Provides diagnostic information for failures</li>
            </ul>
            
            <p className="mt-4"><strong>If tests fail:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Check your internet connection</li>
              <li>Verify Firebase project configuration</li>
              <li>Check Firestore security rules in Firebase Console</li>
              <li>Try from a different network</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
