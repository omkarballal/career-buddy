
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: "AIzaSyD55K01vIFN20fKyNN6DTeUYKsY1iPzDRg",
  authDomain: "buddy-e060b.firebaseapp.com",
  projectId: "buddy-e060b",
  storageBucket: "buddy-e060b.firebasestorage.app",
  messagingSenderId: "220200758330",
  appId: "1:220200758330:web:70cf9fac56af5b47c21903"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}