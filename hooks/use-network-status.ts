import { useState, useEffect } from 'react';

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') return;

    const updateNetworkStatus = () => {
      const online = navigator.onLine;
      setIsOnline(online);
      
      if (!online) {
        setWasOffline(true);
      }
    };

    // Set initial status
    updateNetworkStatus();

    // Listen for network changes
    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);

    return () => {
      window.removeEventListener('online', updateNetworkStatus);
      window.removeEventListener('offline', updateNetworkStatus);
    };
  }, []);

  const resetOfflineFlag = () => setWasOffline(false);

  return { isOnline, wasOffline, resetOfflineFlag };
}
