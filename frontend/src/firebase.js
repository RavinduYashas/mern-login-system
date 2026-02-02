// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  // apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  apiKey:  "AIzaSyBlkblOrRYheIltVWmYMiWo_IGOj-0LxOE",
  authDomain: "mern-ry1.firebaseapp.com",
  projectId: "mern-ry1",
  // storageBucket: "mern-ry1.firebasestorage.app",
    storageBucket: "mern-ry1.appspot.com",
  messagingSenderId: "55479346404",
  appId: "1:55479346404:web:cc6f6ffaed1e3a01f678f1"
};
console.log("ENV KEY:", import.meta.env.VITE_FIREBASE_API_KEY);


// Initialize Firebase
export const app = initializeApp(firebaseConfig);