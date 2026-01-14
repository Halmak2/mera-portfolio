import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBDQ1ZVVAdnbMp84U-u9Qjdw3b2bDjc0L4",
  authDomain: "my-bio-b19b1.firebaseapp.com",
  projectId: "my-bio-b19b1",
  storageBucket: "my-bio-b19b1.firebasestorage.app",
  messagingSenderId: "419674280836",
  appId: "1:419674280836:web:03000e71bc2fefb58a43d1",
  measurementId: "G-YR4JBHVCDY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export these so we can use them in our components
export const db = getFirestore(app);
export const auth = getAuth(app);