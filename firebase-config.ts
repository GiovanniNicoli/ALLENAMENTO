import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// IMPORTANT: Your Firebase project credentials are now read from environment variables.
// This is a security best practice to avoid committing sensitive keys to source control.
// For deployment, you must set these variables in your hosting provider's dashboard (e.g., Vercel, Netlify).
// For local development, you can create a `.env.local` file (which is ignored by Git) and add them there.
const firebaseConfig = {
    apiKey: process.env.API_KEY || "MISSING_IN_ENV",
    authDomain: process.env.AUTH_DOMAIN || "MISSING_IN_ENV",
    projectId: process.env.PROJECT_ID || "MISSING_IN_ENV",
    storageBucket: process.env.STORAGE_BUCKET || "MISSING_IN_ENV",
    messagingSenderId: process.env.MESSAGING_SENDER_ID || "MISSING_IN_ENV",
    appId: process.env.APP_ID || "MISSING_IN_ENV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { db };