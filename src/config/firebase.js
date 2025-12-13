import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAYVnT7E9Sq67fOjivRd1BtR_EnqbqJ0CQ",
  authDomain: "accounting-game-platform.firebaseapp.com",
  projectId: "accounting-game-platform",
  storageBucket: "accounting-game-platform.firebasestorage.app",
  messagingSenderId: "672101594694",
  appId: "1:672101594694:web:c08ad6aed7511ed61f7c47",
  measurementId: "G-W97LTNSQ7F"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
