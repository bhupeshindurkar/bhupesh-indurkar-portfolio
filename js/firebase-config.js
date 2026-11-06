import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

// Firebase configuration for Bhupesh's portfolio
const firebaseConfig = {
  apiKey: "AIzaSyBGgvF4rlFDIaccKZLYcTEst7r6J6dsbM0",
  authDomain: "bhupesh-portfolio-cace7.firebaseapp.com",
  projectId: "bhupesh-portfolio-cace7",
  storageBucket: "bhupesh-portfolio-cace7.firebasestorage.app",
  messagingSenderId: "634384916633",
  appId: "1:634384916633:web:80e4064ef823cc45271808"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, collection, addDoc, serverTimestamp };
