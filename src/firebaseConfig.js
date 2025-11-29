// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// 🔥 Your latest Firebase Web App config
const firebaseConfig = {
  apiKey: "AIzaSyC5rbJ_xTxPM5TgNh4HONY48hKXQ5Qlw-0",
  authDomain: "tourist-c7f39.firebaseapp.com",
  projectId: "tourist-c7f39",
  storageBucket: "tourist-c7f39.firebasestorage.app",
  messagingSenderId: "508331026324",
  appId: "1:508331026324:web:064cf11a57b93b2d6e5181",
  measurementId: "G-WV97HS58JL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics (optional, works only in production / localhost under HTTPS)
export const analytics = getAnalytics(app);

// Firebase Authentication
export const auth = getAuth(app);
