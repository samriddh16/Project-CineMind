// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCEdRBQOdw2Z3kZ6LAt2OeGY_uuLawcGS0",
    authDomain: "cinemind-2ee2c.firebaseapp.com",
    projectId: "cinemind-2ee2c",
    storageBucket: "cinemind-2ee2c.firebasestorage.app",
    messagingSenderId: "800837665924",
    appId: "1:800837665924:web:3b030915cc78b29aeceed1",
    measurementId: "G-HDFMXLNZRV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();