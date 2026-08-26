import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import { getKoreanAuthErrorMessage } from './authErrors';

interface AuthContextType {
  user: User | null;
  isAuthLoading: boolean;
  authError: string | null;
  isConfigured: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth) {
      setIsAuthLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setIsAuthLoading(false);
      },
      (error) => {
        console.error('Firebase Auth observer error:', error);
        setIsAuthLoading(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, []);

  const clearError = () => {
    setAuthError(null);
  };

  const signUp = async (email: string, password: string): Promise<void> => {
    setAuthError(null);
    if (!auth) {
      const msg = getKoreanAuthErrorMessage('auth/not-configured');
      setAuthError(msg);
      throw new Error(msg);
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      const koreanMsg = getKoreanAuthErrorMessage(code);
      setAuthError(koreanMsg);
      throw new Error(koreanMsg);
    }
  };

  const login = async (email: string, password: string): Promise<void> => {
    setAuthError(null);
    if (!auth) {
      const msg = getKoreanAuthErrorMessage('auth/not-configured');
      setAuthError(msg);
      throw new Error(msg);
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      const koreanMsg = getKoreanAuthErrorMessage(code);
      setAuthError(koreanMsg);
      throw new Error(koreanMsg);
    }
  };

  const logout = async (): Promise<void> => {
    setAuthError(null);
    if (!auth) {
      setUser(null);
      return;
    }

    try {
      await signOut(auth);
    } catch (err: unknown) {
      console.error('Logout error:', err);
      const code = (err as { code?: string })?.code || '';
      const koreanMsg = getKoreanAuthErrorMessage(code);
      setAuthError(koreanMsg);
      throw new Error(koreanMsg);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthLoading,
        authError,
        isConfigured: isFirebaseConfigured,
        signUp,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
