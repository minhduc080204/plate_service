import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDI0b3x5OipkvjuKgD3K-K-6dHJVF8TCHM",
    authDomain: "plate-detection-55a9e.firebaseapp.com",
    databaseURL: "https://plate-detection-55a9e-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "plate-detection-55a9e",
    storageBucket: "plate-detection-55a9e.firebasestorage.app",
    messagingSenderId: "177975221957",
    appId: "1:177975221957:web:fa70036fb3b020b44ddaac",
    measurementId: "G-R8N7PFQB99"
  };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
