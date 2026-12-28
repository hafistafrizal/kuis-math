// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Biarkan firebaseConfig milikmu tetap seperti yang sudah kamu copy dari Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyBH-rU5nuVMdxYXOrIr_UkZ13hXf-eIcIA",
    authDomain: "quiz-math-ea9da.firebaseapp.com",
    projectId: "quiz-math-ea9da",
    storageBucket: "quiz-math-ea9da.firebasestorage.app",
    messagingSenderId: "489526752594",
    appId: "1:489526752594:web:2e5b67a04079bf027b368b",
    measurementId: "G-26L8M96EF3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);