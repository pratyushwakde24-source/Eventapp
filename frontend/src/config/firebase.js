import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC640XTT1nm7EPb0fRhE1vlILiLK8yvWiE",
  authDomain: "eventbooker-1343c.firebaseapp.com",
  projectId: "eventbooker-1343c",
  storageBucket: "eventbooker-1343c.firebasestorage.app",
  messagingSenderId: "563936083011",
  appId: "1:563936083011:web:bdafdff065e888f331e8f6",
  measurementId: "G-F8132DGQ7T"
}; 

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with proper error handling
export const auth = getAuth(app);

// Configure Google Auth Provider with proper settings
const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: 'select_account'
});

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result;
  } catch (error) {
    console.error("Google Sign-In Error:", error.code, error.message);
    throw error;
  }
};