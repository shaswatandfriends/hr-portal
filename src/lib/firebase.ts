// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "hr-compass-uamgh",
  "appId": "1:11573411425:web:5945ebb3314081a5133420",
  "storageBucket": "hr-compass-uamgh.firebasestorage.app",
  "apiKey": "AIzaSyBvM1W2ValRm9nBF81SNUVfq1JgYEPFGI4",
  "authDomain": "hr-compass-uamgh.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "11573411425"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
