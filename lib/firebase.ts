// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBaOBunaDpXrJexTWw2kH6BQWUuMt0svH4",
  authDomain: "zazen-7dfa1.firebaseapp.com",
  projectId: "zazen-7dfa1",
  storageBucket: "zazen-7dfa1.firebasestorage.app",
  messagingSenderId: "3132357746",
  appId: "1:3132357746:web:be521bbe8895f107c556eb",
  measurementId: "G-VCSKDMF6N2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Initialize Analytics (only in browser)
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export { analytics };
export default app;
