import { initializeApp, getApps, cert } from "firebase-admin/app"
import { getAuth } from "firebase-admin/auth"
import { getFirestore } from "firebase-admin/firestore"

// Initialize Firebase Admin SDK if not already initialized
if (!getApps().length) {
  // Use environment variables for credentials
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_PRIVATE_KEY

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Firebase Admin credentials. Please set NEXT_PUBLIC_FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY environment variables."
    )
  }

  initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      // Replace escaped newlines in private key
      privateKey: privateKey.replace(/\\n/g, "\n"),
    }),
  })
}

// Initialize Firebase services
const firebaseAdminAuth = getAuth()
const firebaseAdminDb = getFirestore()

export { firebaseAdminAuth, firebaseAdminDb }
