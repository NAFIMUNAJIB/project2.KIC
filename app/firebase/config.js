import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDGxShMBEPCWQkaps6uVkZTLGFfolBKo50",
  authDomain: "project-advance2.firebaseapp.com",
  databaseURL: "https://project-advance2-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "project-advance2",
  storageBucket: "project-advance2.firebasestorage.app",
  messagingSenderId: "1052213796385",
  appId: "1:1052213796385:web:1ef7054395c74694cccd60",
  measurementId: "G-YD32PF5YKC",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
