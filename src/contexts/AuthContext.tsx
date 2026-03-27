import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loading: true,
  logout: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Initial check for sessions in localStorage (for mock backend login or persistent sessions)
    const studentSession = localStorage.getItem('student_session');
    const employerSession = localStorage.getItem('employer_session');
    const legacySession = localStorage.getItem('user_session');
    
    const session = studentSession || employerSession || legacySession;

    if (session) {
      try {
        const userData = JSON.parse(session);
        // Create a mock User object to satisfy the type
        setCurrentUser({
          email: userData.email,
          displayName: userData.name,
          uid: userData.uid || ('mock_uid_' + userData.email),
        } as any);
      } catch (e) {
        console.error('Error parsing user_session:', e);
      }
    }

    // 2. Firebase Auth listener
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
      } else {
        // Only clear if there's no mock session either
        if (!localStorage.getItem('user_session')) {
          setCurrentUser(null);
        }
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const logout = async () => {
    localStorage.removeItem('user_session');
    localStorage.removeItem('student_session');
    localStorage.removeItem('employer_session');
    return signOut(auth);
  };

  const value = {
    currentUser,
    loading,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
