import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, ADMIN_EMAIL } from '../firebase';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  isAdminModalOpen: boolean;
  openAdminModal: () => void;
  closeAdminModal: () => void;
  signInAsAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const isAdmin = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (
        currentUser &&
        (!currentUser.emailVerified ||
          currentUser.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase())
      ) {
        setAuthError(
          `La cuenta "${currentUser.email || 'desconocida'}" no tiene permisos de administrador.`
        );
      } else {
        setAuthError(null);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === '1' || window.location.hash === '#admin') {
        setIsAdminModalOpen(true);
      }
    }
  }, []);

  const signInAsAdmin = async () => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const signedUser = result.user;
      if (
        !signedUser.emailVerified ||
        signedUser.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()
      ) {
        setAuthError(
          `Acceso denegado: la cuenta "${signedUser.email || ''}" no es el administrador autorizado.`
        );
        await signOut(auth);
      } else {
        setIsAdminModalOpen(false);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo completar el inicio de sesión.';
      if (!message.includes('popup-closed-by-user')) {
        setAuthError('No se pudo iniciar sesión con Google. Inténtalo nuevamente.');
      }
    }
  };

  const signOutAdmin = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        authError,
        isAdminModalOpen,
        openAdminModal: () => {
          setAuthError(null);
          setIsAdminModalOpen(true);
        },
        closeAdminModal: () => setIsAdminModalOpen(false),
        signInAsAdmin,
        signOutAdmin,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider');
  }
  return ctx;
}
