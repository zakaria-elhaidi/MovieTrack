import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from './firebase';

export const register = (email, password) =>
  createUserWithEmailAndPassword(auth, email.trim(), password);

export const login = (email, password) =>
  signInWithEmailAndPassword(auth, email.trim(), password);

export const logout = () => signOut(auth);

export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);
export const subscribeToAuth = onAuthChange;

// Retourne une clé de translations.js
export const getErrorKey = (error) => {
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'errCredentials';
    case 'auth/email-already-in-use':
      return 'errEmailUsed';
    case 'auth/network-request-failed':
      return 'errNetwork';
    default:
      return 'errUnknown';
  }
};
