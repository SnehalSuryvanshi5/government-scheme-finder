import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCyEGvBAi2eosxOztjgxVSbe6-_TrQS5Kc",
  authDomain: "government-scheme-finder-44311.firebaseapp.com",
  projectId: "government-scheme-finder-44311",
  storageBucket: "government-scheme-finder-44311.firebasestorage.app",
  messagingSenderId: "473516622383",
  appId: "1:473516622383:web:c61dff2bef9dc4d688fcda",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);