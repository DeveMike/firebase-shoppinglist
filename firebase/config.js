import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCpqGLtqUvImoZewzRpQgBnFqeusWbxtAg",
  authDomain: "fir-shoppinglist-f7a49.firebaseapp.com",
  projectId: "fir-shoppinglist-f7a49",
  storageBucket: "fir-shoppinglist-f7a49.firebasestorage.app",
  messagingSenderId: "473654423842",
  appId: "1:473654423842:web:0d866ea19f11ad4641f57b",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);