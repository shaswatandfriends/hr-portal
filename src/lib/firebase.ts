// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "hr-compass-uamgh",
  "appId": "1:11573411425:web:5945ebb3314081a5133420",
  "storageBucket": "hr-compass-uamgh.appspot.com",
  "apiKey": "AIzaSyBvM1W2ValRm9nBF81SNUVfq1JgYEPFGI4",
  "authDomain": "hr-compass-uamgh.firebaseapp.com",
  "messagingSenderId": "11573411425"
};

// Initialize Firebase for SSR
const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);
const storage: FirebaseStorage = getStorage(app);

export { app, auth, db, storage };
