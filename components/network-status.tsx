"use client"

import { useNetworkStatus } from "@/hooks/use-network-status"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wifi, WifiOff } from "lucide-react"

export function NetworkStatus() {
  const { isOnline, wasOffline, resetOfflineFlag } = useNetworkStatus()

  if (isOnline && !wasOffline) {
    return null
  }

  if (isOnline && wasOffline) {
    // Show a brief "back online" message
    setTimeout(resetOfflineFlag, 3000)
    return (
      <Alert className="fixed top-4 right-4 w-auto max-w-sm z-50 bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
        <Wifi className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-800 dark:text-green-200">
          Back online! Changes will sync automatically.
        </AlertDescription>
      </Alert>
    )
  }

  if (!isOnline) {
    return (
      <Alert className="fixed top-4 right-4 w-auto max-w-sm z-50 bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800">
        <WifiOff className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800 dark:text-amber-200">
          You're offline. Changes will be saved locally.
        </AlertDescription>
      </Alert>
    )
  }

  return null
}
