import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company?: string;
  location?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Check if the error is due to offline status
const isOfflineError = (error: any): boolean => {
  return error?.code === 'unavailable' || 
         error?.message?.includes('offline') ||
         error?.message?.includes('network') ||
         error?.message?.includes('Failed to get document because the client is offline');
};

// Create a timeout wrapper for Firestore operations with retry
const withTimeoutAndRetry = async <T>(
  operation: () => Promise<T>, 
  timeoutMs: number = 20000, 
  maxRetries: number = 2
): Promise<T> => {
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Firestore operation attempt ${attempt + 1}/${maxRetries + 1}`);
      
      return await Promise.race([
        operation(),
        new Promise<T>((_, reject) => 
          setTimeout(() => reject(new Error(`Firestore operation timed out after ${timeoutMs}ms (attempt ${attempt + 1})`)), timeoutMs)
        )
      ]);
    } catch (error: any) {
      lastError = error;
      console.warn(`Firestore operation failed on attempt ${attempt + 1}:`, error.message);
      
      // Don't retry on the last attempt
      if (attempt < maxRetries) {
        // Wait before retrying (exponential backoff)
        const delay = Math.min(1000 * Math.pow(2, attempt), 5000);
        console.log(`Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw lastError;
};

// Legacy timeout function for backward compatibility
const withTimeout = <T>(promise: Promise<T>, timeoutMs: number = 20000): Promise<T> => {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => 
      setTimeout(() => reject(new Error(`Firestore operation timed out after ${timeoutMs}ms. This may be due to a slow connection or Firestore being temporarily unavailable.`)), timeoutMs)
    )
  ]);
};

// Create user profile with fast timeout for sign-up (fails gracefully)
export const createUserProfileFast = async (userId: string, userData: Partial<UserProfile>) => {
  try {
    const userRef = doc(db, "users", userId);
    const now = new Date();
    
    // Only store the required fields: name, email, company, location (excluding password)
    const profileData = {
      id: userId,
      name: userData.name || '',
      email: userData.email || '',
      company: userData.company || '',
      location: userData.location || '',
      createdAt: now,
      updatedAt: now,
    };

    console.log("Creating user profile with fast timeout:", profileData);
    
    // Fast timeout - only 8 seconds, no retries
    await Promise.race([
      setDoc(userRef, profileData, { merge: true }),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Fast Firestore timeout - will use local storage')), 8000)
      )
    ]);
    
    console.log("User profile created successfully in Firestore (fast)");
    return profileData;
  } catch (error: any) {
    console.warn("Fast Firestore operation failed:", error.message);
    throw error;
  }
};

// Create or update user profile in Firestore
export const createUserProfile = async (userId: string, userData: Partial<UserProfile>) => {
  try {
    const userRef = doc(db, "users", userId);
    const now = new Date();
    
    // Only store the required fields: name, email, company, location (excluding password)
    const profileData = {
      id: userId,
      name: userData.name || '',
      email: userData.email || '',
      company: userData.company || '',
      location: userData.location || '',
      createdAt: now,
      updatedAt: now,
    };
    
    console.log("Creating user profile with data:", profileData);
    
    // Use retry mechanism for creating user profile
    await withTimeoutAndRetry(
      () => setDoc(userRef, profileData, { merge: true }),
      20000, // 20 second timeout per attempt
      2      // 3 total attempts
    );
    
    console.log("User profile created successfully in Firestore");
    return profileData;  } catch (error: any) {
    console.error("Error creating user profile:", error);
    
    if (error.message?.includes('timed out')) {
      console.warn("Firestore operation timed out, falling back to localStorage");
    }
    
    if (isOfflineError(error) || error.message?.includes('timed out')) {
      // Store data locally for offline scenarios
      if (typeof window !== "undefined") {
        const now = new Date();
        const localData = {
          ...userData,
          id: userId,
          createdAt: now,
          updatedAt: now,
          _offline: true,
        };
        localStorage.setItem(`zazen_profile_${userId}`, JSON.stringify(localData));
        console.warn("Stored profile data locally due to offline status");
        return localData;
      }
    }
    
    throw error;
  }
};

// Get user profile from Firestore
export const getUserProfile = async (userId: string): Promise<UserProfile | null> => {
  try {
    const userRef = doc(db, "users", userId);    console.log("Fetching user profile from Firestore...");
    
    // Use retry mechanism for fetching user profile
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      const data = userSnap.data();
      console.log("User profile fetched successfully from Firestore");
      return {
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as UserProfile;
    } else {
      console.log("No user profile found in Firestore");
      return null;
    }  } catch (error: any) {
    console.error("Error getting user profile:", error);
    
    if (error.message?.includes('timed out')) {
      console.warn("Firestore fetch timed out, checking localStorage");
    }
    
    if (isOfflineError(error) || error.message?.includes('timed out')) {
      // Try to get data from localStorage when offline
      if (typeof window !== "undefined") {
        const localData = localStorage.getItem(`zazen_profile_${userId}`);
        if (localData) {
          const parsedData = JSON.parse(localData);
          console.warn("Retrieved profile data from local storage due to offline status");
          return {
            ...parsedData,
            createdAt: new Date(parsedData.createdAt),
            updatedAt: new Date(parsedData.updatedAt),
          } as UserProfile;
        }
      }
    }
    
    throw error;
  }
};

// Update user profile in Firestore
export const updateUserProfile = async (userId: string, updates: Partial<UserProfile>) => {
  try {
    const userRef = doc(db, "users", userId);
    const updateData = {
      ...updates,
      updatedAt: new Date(),
    };
    
    await updateDoc(userRef, updateData);
    return updateData;
  } catch (error: any) {
    console.error("Error updating user profile:", error);
    
    if (isOfflineError(error)) {
      // Update local storage when offline
      if (typeof window !== "undefined") {
        const existingData = localStorage.getItem(`zazen_profile_${userId}`);
        if (existingData) {
          const parsedData = JSON.parse(existingData);
          const updatedData = {
            ...parsedData,
            ...updates,
            updatedAt: new Date(),
            _offline: true,
            _pendingUpdate: true,
          };
          localStorage.setItem(`zazen_profile_${userId}`, JSON.stringify(updatedData));
          console.warn("Updated profile data locally due to offline status");
          return updatedData;
        }
      }
    }
    
    throw error;
  }
};
