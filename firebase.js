import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCJC_BAWLlhcMosmy1oB0DjgvsRYYwXqik",
  authDomain: "amcad-92875.firebaseapp.com",
  projectId: "amcad-92875",
  storageBucket: "amcad-92875.firebasestorage.app",
  messagingSenderId: "932617103823",
  appId: "1:932617103823:web:682421cfa058094f344aba",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);