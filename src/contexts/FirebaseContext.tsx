import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  ADMIN_EMAIL,
  testConnection,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isSigningIn: boolean;
  authError: string | null;
  cloudReachable: boolean;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

async function syncPrivateProfile(user: User) {
  if (!user.emailVerified) return;
  const path = `users/${user.uid}/private/profile`;
  try {
    const profileRef = doc(db, 'users', user.uid, 'private', 'profile');
    const displayName = (user.displayName || user.email?.split('@')[0] || 'Student').slice(0, 80);
    const payload: Record<string, unknown> = {
      userId: user.uid,
      displayName,
      updatedAt: serverTimestamp(),
    };
    if (user.email) {
      payload.email = user.email.slice(0, 160);
    }
    await setDoc(profileRef, payload, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudReachable, setCloudReachable] = useState(true);

  useEffect(() => {
    let active = true;
    testConnection().then((ok) => {
      if (active) setCloudReachable(ok);
    });

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        syncPrivateProfile(currentUser);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      await syncPrivateProfile(result.user);
      return result.user;
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups and try again.');
      } else {
        setAuthError('Could not complete Google sign-in. Please try again.');
        console.error('Auth sign-in error:', error);
      }
      return null;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Sign-out error:', error);
      setAuthError('Could not sign out right now.');
    }
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const isAdmin = useMemo(() => {
    return Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);
  }, [user]);

  const value = useMemo<FirebaseContextValue>(
    () => ({
      user,
      authReady,
      isAdmin,
      isSigningIn,
      authError,
      cloudReachable,
      signInWithGoogle,
      signOutUser,
      clearAuthError,
    }),
    [user, authReady, isAdmin, isSigningIn, authError, cloudReachable, signInWithGoogle, signOutUser, clearAuthError]
  );

  return <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>;
}

export function useFirebase() {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return ctx;
}
