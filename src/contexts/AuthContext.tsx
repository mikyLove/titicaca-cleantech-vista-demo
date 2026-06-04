import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types';
import { SEED_USERS } from '../mockData';

interface AuthContextValue {
  currentUser: User | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  guestLogin: () => User;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Seed users list for demo if missing
    const savedUsers = localStorage.getItem('titicaca_users');
    if (!savedUsers) {
      localStorage.setItem('titicaca_users', JSON.stringify(SEED_USERS));
    }

    const active = localStorage.getItem('titicaca_current_user');
    if (active) {
      try {
        setCurrentUser(JSON.parse(active) as User);
      } catch {
        localStorage.removeItem('titicaca_current_user');
        setCurrentUser(null);
      }
    }
  }, []);

  const login = (user: User) => {
    localStorage.setItem('titicaca_current_user', JSON.stringify(user));
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('titicaca_current_user');
    setCurrentUser(null);
  };

  const guestLogin = () => {
    const guest: User = {
      id: 'guest-user',
      email: 'guest@titicaca-demo.com',
      name: 'Invitado Demo',
      role: 'Guest Investigator',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
    };

    // ensure guest is present in users seed list
    try {
      const saved = localStorage.getItem('titicaca_users');
      const users = saved ? JSON.parse(saved) : [];
      if (!users.some((u: any) => u && u.email === guest.email)) {
        users.push(guest);
        localStorage.setItem('titicaca_users', JSON.stringify(users));
      }
    } catch {}

    login(guest);
    return guest;
  };

  return (
    <AuthContext.Provider value={{ currentUser, user: currentUser, isAuthenticated: !!currentUser, login, logout, guestLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
