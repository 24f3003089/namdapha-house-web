"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase/client";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getStore } from "@/lib/data/store";
import type { Profile, Role } from "@/lib/types";

const DEMO_PROFILE: Profile = {
  uid: "demo-super-admin",
  email: "demo@namdapha.local",
  name: "Demo Super Admin",
  role: "super_admin",
  domains: [],
  active: true,
  createdAt: "2026-10-25T09:00:00.000Z",
};

type AuthState = {
  ready: boolean;
  mode: "firebase" | "local";
  user: User | null;
  profile: Profile | null;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(!isFirebaseConfigured);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(
    isFirebaseConfigured ? null : DEMO_PROFILE,
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const bundle = getFirebase();
    if (!bundle) {
      // Demo mode: mirror the built-in Super Admin into the local users
      // collection so People & roles and the staff counter stay truthful.
      void (async () => {
        try {
          const store = getStore();
          const existing = await store.getOne<Profile>("users", DEMO_PROFILE.uid);
          if (!existing) {
            await store.put("users", DEMO_PROFILE.uid, { ...DEMO_PROFILE });
          }
        } catch {
          // A failed demo write must never block the site.
        }
      })();
      return;
    }
    const { auth, db } = bundle;

    let profileUnsub: (() => void) | null = null;

    const authUnsub = onAuthStateChanged(auth, async (nextUser) => {
      profileUnsub?.();
      profileUnsub = null;
      setUser(nextUser);
      setError(null);

      if (!nextUser) {
        setProfile(null);
        setReady(true);
        return;
      }

      const ref = doc(db, "users", nextUser.uid);
      const snap = await getDoc(ref);

      if (!snap.exists()) {
        const fresh: Profile = {
          uid: nextUser.uid,
          email: nextUser.email ?? "",
          name: nextUser.displayName ?? nextUser.email?.split("@")[0] ?? "Member",
          role: "student",
          domains: [],
          active: true,
          createdAt: new Date().toISOString(),
        };
        try {
          await setDoc(ref, fresh);
        } catch {
          // Rules may block self-signup writes if the project is locked down.
        }
        setProfile(fresh);
        setReady(true);
        return;
      }

      profileUnsub = onSnapshot(ref, (live) => {
        if (live.exists()) setProfile(live.data() as Profile);
        setReady(true);
      });
    });

    return () => {
      authUnsub();
      profileUnsub?.();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const bundle = getFirebase();
    if (!bundle) throw new Error("Firebase is not configured.");
    setError(null);
    try {
      await signInWithEmailAndPassword(bundle.auth, email, password);
    } catch (cause) {
      const message = readableAuthError(cause);
      setError(message);
      throw new Error(message);
    }
  }, []);

  const signUp = useCallback(
    async (name: string, email: string, password: string) => {
      const bundle = getFirebase();
      if (!bundle) throw new Error("Firebase is not configured.");
      setError(null);
      try {
        const credential = await createUserWithEmailAndPassword(
          bundle.auth,
          email,
          password,
        );
        await updateProfile(credential.user, { displayName: name });
        const fresh: Profile = {
          uid: credential.user.uid,
          email,
          name,
          role: "student",
          domains: [],
          active: true,
          createdAt: new Date().toISOString(),
        };
        await setDoc(doc(bundle.db, "users", credential.user.uid), fresh);
        setProfile(fresh);
      } catch (cause) {
        const message = readableAuthError(cause);
        setError(message);
        throw new Error(message);
      }
    },
    [],
  );

  const signInWithGoogle = useCallback(async () => {
    const bundle = getFirebase();
    if (!bundle) throw new Error("Firebase is not configured.");
    setError(null);
    try {
      await signInWithPopup(bundle.auth, new GoogleAuthProvider());
    } catch (cause) {
      const message = readableAuthError(cause);
      setError(message);
      throw new Error(message);
    }
  }, []);

  const signOut = useCallback(async () => {
    const bundle = getFirebase();
    if (bundle) await firebaseSignOut(bundle.auth);
    setProfile(isFirebaseConfigured ? null : DEMO_PROFILE);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const bundle = getFirebase();
    if (!bundle) throw new Error("Firebase is not configured.");
    await sendPasswordResetEmail(bundle.auth, email);
  }, []);

  const refreshProfile = useCallback(async () => {
    const bundle = getFirebase();
    if (!bundle || !bundle.auth.currentUser) return;
    const snap = await getDoc(doc(bundle.db, "users", bundle.auth.currentUser.uid));
    if (snap.exists()) setProfile(snap.data() as Profile);
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      ready,
      mode: isFirebaseConfigured ? "firebase" : "local",
      user,
      profile,
      error,
      signIn,
      signUp,
      signInWithGoogle,
      signOut,
      resetPassword,
      refreshProfile,
    }),
    [
      ready,
      user,
      profile,
      error,
      signIn,
      signUp,
      signInWithGoogle,
      signOut,
      resetPassword,
      refreshProfile,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

export function useRole(): Role | undefined {
  return useAuth().profile?.role;
}

function readableAuthError(cause: unknown): string {
  const code =
    typeof cause === "object" && cause && "code" in cause
      ? String((cause as { code: unknown }).code)
      : "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That email and password combination did not match an account.";
    case "auth/email-already-in-use":
      return "An account already exists for that email. Try signing in instead.";
    case "auth/weak-password":
      return "Use a password with at least 6 characters.";
    case "auth/invalid-email":
      return "That email address is not valid.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a minute and try again.";
    case "auth/popup-closed-by-user":
      return "The Google sign-in window was closed before finishing.";
    case "auth/unauthorized-domain":
      return "This domain is not authorised in the Firebase console (Authentication → Settings → Authorised domains).";
    case "auth/operation-not-allowed":
      return "Enable Email/Password (and Google) in Firebase Authentication → Sign-in method.";
    default:
      return cause instanceof Error ? cause.message : "Something went wrong.";
  }
}
