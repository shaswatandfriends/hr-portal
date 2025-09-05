
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "hr-compass-uamgh",
  "appId": "1:11573411425:web:5945ebb3314081a5133420",
  "storageBucket": "hr-compass-uamgh.appspot.com",
  "apiKey": "AIzaSyBvM1W2ValRm9nBF81SNUVfq1JgYEPFGI4",
  "authDomain": "hr-compass-uamgh.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "11573411425"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
