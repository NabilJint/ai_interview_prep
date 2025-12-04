// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAgbqH-BgIBatO0OpkLZnEatdf3pRkMook",
  authDomain: "interview-prep-01.firebaseapp.com",
  projectId: "interview-prep-01",
  storageBucket: "interview-prep-01.firebasestorage.app",
  messagingSenderId: "302831942904",
  appId: "1:302831942904:web:a0c2522f2c541b3e2d0f0d",
  measurementId: "G-NB74E5XZS1",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
