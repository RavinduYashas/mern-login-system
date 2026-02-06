// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  // apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  apiKey:  "#############################",
  authDomain: "#####################",
  projectId: "###########",
  // storageBucket: "mern-ry1.firebasestorage.app",
    storageBucket: "#########################",
  messagingSenderId: "#####################",
  appId: "###############################"
};
console.log("ENV KEY:", import.meta.env.VITE_FIREBASE_API_KEY);


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
