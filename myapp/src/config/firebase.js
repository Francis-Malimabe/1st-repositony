// Import Firebase modules
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: "AIzaSyAjAgMj48ee3GN-MkTMl1o9KVdgmweC_9I",
  authDomain: "movie-restaurant-review.firebaseapp.com",
  projectId: "movie-restaurant-review",
  storageBucket: "movie-restaurant-review.firebasestorage.app",
  messagingSenderId: "53985400401",
  appId: "1:53985400401:web:58e560a3c42d6a9921ca70",
  measurementId: "G-P45N8S8EBF"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
const db = getFirestore(app);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Export database and auth to use in other files
export { db, auth };