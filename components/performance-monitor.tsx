"use client"

import { useEffect, useState } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wifi, WifiOff, Clock } from "lucide-react"

export function PerformanceMonitor() {
  const [isOnline, setIsOnline] = useState(true)
  const [slowConnection, setSlowConnection] = useState(false)
  const [connectionType, setConnectionType] = useState<string>("")

  useEffect(() => {
    // Monitor online/offline status
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine)
    }

    // Monitor connection speed
    const checkConnectionSpeed = () => {
      if ('connection' in navigator) {
        const connection = (navigator as any).connection
        if (connection) {
          setConnectionType(connection.effectiveType || 'unknown')
          setSlowConnection(connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g')
        }
      }
    }

    // Set up event listeners
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)
    
    // Check connection initially and periodically
    checkConnectionSpeed()
    const interval = setInterval(checkConnectionSpeed, 5000)

    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
      clearInterval(interval)
    }
  }, [])

  if (!isOnline) {
    return (
      <Alert variant="destructive" className="mb-4">
        <WifiOff className="h-4 w-4" />
        <AlertDescription>
          You're offline. Sign up will be attempted when connection is restored.
        </AlertDescription>
      </Alert>
    )
  }

  if (slowConnection) {
    return (
      <Alert variant="default" className="mb-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
        <Clock className="h-4 w-4" />
        <AlertDescription>
          Slow connection detected ({connectionType}). Sign up may take longer than usual.
        </AlertDescription>
      </Alert>
    )
  }

  return null
}
