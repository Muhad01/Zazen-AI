import { createUserProfile, getUserProfile } from "./firestore";

// Background sync for failed Firestore operations
export class FirestoreSync {
  private static instance: FirestoreSync;
  private syncQueue: Array<() => Promise<void>> = [];
  private isProcessing = false;
  private retryInterval: NodeJS.Timeout | null = null;

  static getInstance(): FirestoreSync {
    if (!FirestoreSync.instance) {
      FirestoreSync.instance = new FirestoreSync();
    }
    return FirestoreSync.instance;
  }

  // Add a profile creation to the sync queue
  queueProfileSync(userId: string, profileData: any) {
    console.log("Queueing profile sync for user:", userId);
    
    const syncOperation = async () => {
      try {
        console.log("Attempting to sync profile for user:", userId);
        await createUserProfile(userId, profileData);
        
        // Remove from localStorage if sync successful
        if (typeof window !== "undefined") {
          localStorage.removeItem(`zazen_profile_${userId}`);
          console.log("Profile synced successfully and removed from local storage");
        }
      } catch (error) {
        console.warn("Profile sync failed, will retry later:", error);
        throw error; // Re-throw to keep in queue
      }
    };

    this.syncQueue.push(syncOperation);
    this.startProcessing();
  }

  // Start processing the sync queue
  private startProcessing() {
    if (this.isProcessing || this.syncQueue.length === 0) {
      return;
    }

    this.isProcessing = true;
    this.processQueue();
  }

  // Process items in the sync queue
  private async processQueue() {
    while (this.syncQueue.length > 0) {
      const operation = this.syncQueue.shift();
      if (!operation) continue;

      try {
        await operation();
        console.log("Sync operation completed successfully");
      } catch (error) {
        console.warn("Sync operation failed, will retry later:", error);
        // Put failed operation back in queue for retry
        this.syncQueue.push(operation);
        break; // Stop processing and wait for retry
      }
    }

    this.isProcessing = false;

    // Set up retry if there are still items in the queue
    if (this.syncQueue.length > 0 && !this.retryInterval) {
      console.log("Setting up retry for failed sync operations");
      this.retryInterval = setTimeout(() => {
        this.retryInterval = null;
        this.startProcessing();
      }, 30000); // Retry after 30 seconds
    }
  }

  // Check for pending local data and sync it
  static async syncPendingData(userId: string) {
    if (typeof window === "undefined") return;

    const localData = localStorage.getItem(`zazen_profile_${userId}`);
    if (localData) {
      try {
        const profileData = JSON.parse(localData);
        if (profileData._needsSync) {
          console.log("Found pending profile data, attempting to sync...");
          
          // Remove sync flag before syncing
          const { _needsSync, ...cleanProfileData } = profileData;
          
          const syncManager = FirestoreSync.getInstance();
          syncManager.queueProfileSync(userId, cleanProfileData);
        }
      } catch (error) {
        console.error("Error parsing local profile data:", error);
      }
    }
  }

  // Clear all pending syncs (useful for testing)
  clearQueue() {
    this.syncQueue = [];
    if (this.retryInterval) {
      clearTimeout(this.retryInterval);
      this.retryInterval = null;
    }
    this.isProcessing = false;
  }
}

// Auto-sync when the page becomes visible (user returns to tab)
if (typeof window !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      // Check for any pending syncs when user returns
      console.log("Page became visible, checking for pending syncs...");
      // This will be called by the auth context when user is available
    }
  });
}
