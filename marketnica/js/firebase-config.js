// ====================================================
// MARKETNICA — Configuración de Firebase
// ====================================================
// 1. Entrá a https://console.firebase.google.com
// 2. Creá un proyecto nuevo (gratis) llamado "marketnica" (o el nombre que quieras)
// 3. Dentro del proyecto: ícono </> "Agregar app web"
// 4. Copiá el objeto firebaseConfig que te da Firebase y PEGALO abajo,
//    reemplazando todo el objeto de ejemplo.
// 5. En el menú izquierdo activá:
//    - Authentication > Sign-in method > habilitar "Correo electrónico/contraseña"
//    - Firestore Database > Crear base de datos (modo producción o prueba)
// ====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  collection,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔑 REEMPLAZÁ ESTE OBJETO CON EL TUYO (Firebase Console > Configuración del proyecto)
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  collection,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
};
