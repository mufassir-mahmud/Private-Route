// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyATkf1yzZns9qT0Ii2lPVjKwf2OcBIHJUY",
  authDomain: "simple-user-auth51.firebaseapp.com",
  projectId: "simple-user-auth51",
  storageBucket: "simple-user-auth51.firebasestorage.app",
  messagingSenderId: "303514234035",
  appId: "1:303514234035:web:898e3855eb936b404b54c6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);