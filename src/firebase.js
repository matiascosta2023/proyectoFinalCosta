import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDs7uvSwZCXi8ulbcK8RyKxBa7jzEVDcY",
  authDomain: "protectofinalcosta.firebaseapp.com",
  projectId: "protectofinalcosta",
  storageBucket: "protectofinalcosta.firebasestorage.app",
  messagingSenderId: "359688043810",
  appId: "1:359688043810:web:0202bcd8d5128bef18397b",
  measurementId: "G-S4XX7LCNK7"
};

const app = initializeApp(firebaseConfig);

// Base de datos Firestore
export const db = getFirestore(app);
