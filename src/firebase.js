import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA8jQOXi351eiJZMUJz9ZSAp47X4NKxpv0",
  authDomain: "my-bookstore-ivan.firebaseapp.com",
  projectId: "my-bookstore-ivan",
  storageBucket: "my-bookstore-ivan.firebasestorage.app",
  messagingSenderId: "369049978014",
  appId: "1:369049978014:web:5efd8df52f6b71f030278f",
  databaseURL: "https://my-bookstore-ivan-default-rtdb.europe-west1.firebasedatabase.app"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);