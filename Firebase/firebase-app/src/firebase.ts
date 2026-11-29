//Archivo de configuracion inicial. preparar conexion
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC7Y0oSx-cgp3WetK4_abmpnH8283wNBuY",
  authDomain: "ministock-db.firebaseapp.com",
  projectId: "ministock-db",
  storageBucket: "ministock-db.firebasestorage.app",
  messagingSenderId: "349878167422",
  appId: "1:349878167422:web:63a1900c8ded536981b52f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)
export {db};