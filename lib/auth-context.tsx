"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth"
import { auth } from "./firebase"
import { createUserProfile, createUserProfileFast, getUserProfile, UserProfile } from "./firestore"
import { FirestoreSync } from "./firestore-sync"

type User = {
  id: string
  name: string
  email: string
  company?: string
  location?: string
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; message?: string }>
  signUp: (name: string, email: string, password: string, company?: string, location?: string) => Promise<{ success: boolean; message?: string }>
  signOut: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        try {
          // Get user profile from Firestore
          const userProfile = await getUserProfile(firebaseUser.uid)
          if (userProfile) {
            console.log("Loading user profile from Firestore:", userProfile)
            setUser({
              id: firebaseUser.uid,
              name: userProfile.name,
              email: userProfile.email,
              company: userProfile.company,
              location: userProfile.location,
            })
            
            // Check for any pending syncs
            FirestoreSync.syncPendingData(firebaseUser.uid)
          } else {
            // Create basic profile if it doesn't exist
            const basicProfile = {
              name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
              email: firebaseUser.email || '',
            }
            await createUserProfile(firebaseUser.uid, basicProfile)
            setUser({
              id: firebaseUser.uid,
              ...basicProfile,
            })
          }
        } catch (error: any) {
          console.error("Error loading user profile:", error)
          
          // Handle offline scenarios
          if (error?.code === 'unavailable' || error?.message?.includes('offline')) {
            // Try to load from localStorage as fallback
            try {
              const localData = localStorage.getItem(`zazen_profile_${firebaseUser.uid}`)
              if (localData) {
                const parsedData = JSON.parse(localData)
                setUser({
                  id: firebaseUser.uid,
                  name: parsedData.name || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
                  email: parsedData.email || firebaseUser.email || '',
                  company: parsedData.company,
                  location: parsedData.location,
                })
              } else {
                // Fallback to basic user info from Firebase Auth
                setUser({
                  id: firebaseUser.uid,
                  name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
                  email: firebaseUser.email || '',
                })
              }
            } catch (localError) {
              console.error("Error loading local user data:", localError)
              setUser({
                id: firebaseUser.uid,
                name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
                email: firebaseUser.email || '',
              })
            }
          } else {
            // For other errors, use basic Firebase Auth data
            setUser({
              id: firebaseUser.uid,
              name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
              email: firebaseUser.email || '',
            })
          }
        }
      } else {
        setUser(null)
      }
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      console.log("Attempting sign in for:", email) // Debug log
      await signInWithEmailAndPassword(auth, email, password)
      console.log("Sign in successful") // Debug log
      return { success: true }
    } catch (error: any) {
      console.error("Sign in failed:", error)
      console.log("Error code:", error.code) // Debug log
      let message = "An error occurred during sign in"
      
      if (error.code === 'auth/user-not-found') {
        message = "No account found with this email address. Please sign up first."
      } else if (error.code === 'auth/wrong-password') {
        message = "Incorrect password. Please try again."
      } else if (error.code === 'auth/invalid-email') {
        message = "Invalid email address format."
      } else if (error.code === 'auth/invalid-credential') {
        message = "Invalid email or password. Please check your credentials and try again."
      } else if (error.code === 'auth/too-many-requests') {
        message = "Too many failed attempts. Please try again later."
      } else if (error.code === 'auth/network-request-failed') {
        message = "Network error. Please check your connection and try again."
      } else if (error.code === 'auth/user-disabled') {
        message = "This account has been disabled. Please contact support."
      }
      
      return { success: false, message }
    } finally {
      setIsLoading(false)
    }
  }

  const signUp = async (name: string, email: string, password: string, company?: string, location?: string) => {
    setIsLoading(true)
    try {
      console.log("Attempting sign up for:", email) // Debug log
      
      // Step 1: Create Firebase Auth user (with timeout)
      console.log("Step 1: Creating Firebase Auth user...")
      const userCredential = await Promise.race([
        createUserWithEmailAndPassword(auth, email, password),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Firebase Auth signup timed out after 15 seconds')), 15000)
        )
      ]) as any;
      
      console.log("Firebase Auth user created:", userCredential.user.uid) // Debug log
      
      // Step 2: Create user profile in Firestore (with aggressive timeout and graceful failure)
      console.log("Step 2: Creating user profile in Firestore...")
      
      // Store profile data locally first as backup
      const profileData = {
        id: userCredential.user.uid,
        name,
        email,
        company,
        location,
        createdAt: new Date(),
        updatedAt: new Date(),
        _needsSync: true
      }
      
      if (typeof window !== "undefined") {
        localStorage.setItem(`zazen_profile_${userCredential.user.uid}`, JSON.stringify(profileData))
        console.log("Profile data stored locally as backup")
      }
      
      // Try Firestore with a shorter timeout - if it fails, that's OK
      try {
        const firestoreTimeout = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Firestore timeout - continuing with local storage')), 10000)
        );
        
        await Promise.race([
          createUserProfileFast(userCredential.user.uid, {
            name,
            email,
            company,
            location,
          }),
          firestoreTimeout
        ]);
        
        console.log("User profile created successfully in Firestore")
        
        // Remove local backup since Firestore succeeded
        if (typeof window !== "undefined") {
          localStorage.removeItem(`zazen_profile_${userCredential.user.uid}`)
        }
        
      } catch (firestoreError: any) {
        console.warn("Firestore profile creation failed, but continuing with local storage:", firestoreError.message)
        
        // Queue for background sync
        const syncManager = FirestoreSync.getInstance()
        syncManager.queueProfileSync(userCredential.user.uid, {
          name,
          email,
          company,
          location,
        })
        
        console.log("Sign-up will continue with local storage backup")
      }
      
      return { success: true }
    } catch (error: any) {
      console.error("Sign up failed:", error)
      console.log("Error code:", error.code) // Debug log
      let message = "An error occurred during sign up"
      
      if (error.code === 'auth/email-already-in-use') {
        message = "An account with this email already exists. Please sign in instead."
      } else if (error.code === 'auth/invalid-email') {
        message = "Invalid email address format."
      } else if (error.code === 'auth/weak-password') {
        message = "Password should be at least 6 characters."
      } else if (error.code === 'auth/network-request-failed') {
        message = "Network error. Please check your connection and try again."
      }
      
      return { success: false, message }
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
      router.push("/")
    } catch (error) {
      console.error("Sign out failed:", error)
    }
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData })
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
