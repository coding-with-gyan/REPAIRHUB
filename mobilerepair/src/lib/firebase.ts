import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBGAna4JGAGt22m6176wQ-CxEEGBQk0q6s",
  authDomain: "repairhub-41608.firebaseapp.com",
  projectId: "repairhub-41608",
  storageBucket: "repairhub-41608.firebasestorage.app",
  messagingSenderId: "381199994502",
  appId: "1:381199994502:web:4beff51427b9d1e9db0b07",
  measurementId: "G-3K7ZL68EDM",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
