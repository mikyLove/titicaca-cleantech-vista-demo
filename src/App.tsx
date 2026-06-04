/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { User } from './types';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { useAuth } from './contexts/AuthContext';

export default function App() {
  const { currentUser, login, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState<'login' | 'register' | 'dashboard'>('login');
  const [loading, setLoading] = useState(true);

  // Initialize simulated DB
  useEffect(() => {
    // small hydration delay until AuthProvider initializes localStorage
    setTimeout(() => setLoading(false), 50);
  }, []);

  const handleLoginSuccess = (user: User) => {
    login(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600"></div>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Syncing Environmental Network...</p>
        </div>
      </div>
    );
  }

  // Router view selector
  switch (currentPage) {
    case 'register':
      return (
        <Register 
          onRegisterSuccess={handleLoginSuccess} 
          onNavigateToLogin={() => setCurrentPage('login')} 
        />
      );
    case 'dashboard':
      return currentUser ? (
        <Dashboard 
          currentUser={currentUser} 
          onLogout={handleLogout} 
        />
      ) : (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          onNavigateToRegister={() => setCurrentPage('register')} 
        />
      );
    case 'login':
    default:
      return (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          onNavigateToRegister={() => setCurrentPage('register')} 
        />
      );
  }
}

