import React, { useState } from 'react';
import { Droplet, Mail, Lock, LogIn, Sparkles, UserPlus } from 'lucide-react';
import { User } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToRegister: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onNavigateToRegister }) => {
  const [email, setEmail] = useState('alex@titicaca.org');
  const [password, setPassword] = useState('password');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('All credential fields are required.');
      return;
    }

    // Load registered users database
    const usersStr = localStorage.getItem('titicaca_users');
    let usersList: User[] = [];
    if (usersStr) {
      try {
        usersList = JSON.parse(usersStr);
      } catch (err) {
        usersList = [];
      }
    }

    // Match simulated account
    const matched = usersList.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (matched) {
      // simulate success
      onLoginSuccess(matched);
    } else if (email === 'alex@titicaca.org' && password === 'password') {
      // emergency fallback seed (alex)
      const alexUser: User = {
        email: 'alex@titicaca.org',
        name: 'Alex Mercer',
        role: 'Senior Water Quality Analyst',
        avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150'
      };
      onLoginSuccess(alexUser);
    } else {
      setErrorMsg('Simulated account not registered on this workspace yet. Try "alex@titicaca.org" with "password", or sign up as a new researcher.');
    }
  };

  const { guestLogin } = useAuth();

  const handleGuest = () => {
    const guest = guestLogin();
    onLoginSuccess(guest);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4" id="login-layout">
      <div className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2">
        
        {/* Left pane: Branding and system description */}
        <div className="bg-slate-900 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
          <div className="z-10 space-y-4">
            <div className="bg-sky-500/10 h-11 w-11 rounded-2xl flex items-center justify-center text-sky-400">
              <Droplet className="h-6 w-6 text-sky-300 fill-sky-300/30" />
            </div>
            <div>
              <h2 className="font-bold text-xl md:text-2xl text-white tracking-tight">Titicaca CleanTech</h2>
              <p className="text-xs text-sky-300 font-semibold uppercase tracking-wider mt-1">Environmental Monitoring Prototype</p>
            </div>
          </div>

          <div className="z-10 space-y-6 mt-12 md:mt-0">
            <p className="text-slate-300 text-sm leading-relaxed max-w-xs">
              Securely register water quality diagnostics, dissolved oxygen indices, and eutrophication metrics for the Lake Titicaca basin.
            </p>
            
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-sky-300 font-bold text-xs uppercase tracking-wide">
                <Sparkles className="h-4 w-4" />
                <span>Simulated Supabase Auth Seeds</span>
              </div>
              <p className="text-[11px] text-slate-300/90 leading-relaxed font-medium">
                Try logging in with either of these pre-configured investigator accounts (password is <strong className="text-white">password</strong>):
              </p>
              <ul className="text-[10px] text-slate-350 space-y-1 font-mono">
                <li>• alex@titicaca.org (Senior Analyst)</li>
                <li>• emgikey13@gmail.com (Guest Investigator)</li>
              </ul>
              <p className="text-[9px] text-teal-400 font-bold uppercase tracking-wider mt-1">
                ✔ Row-Level Security will filter files instantly
              </p>
            </div>
          </div>

          {/* Decorative ambient vector bulb */}
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
        </div>

        {/* Right pane: Auth credentials form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="space-y-2 mb-6">
            <h3 className="font-bold text-xl text-slate-900">Sign In to Dashboard</h3>
            <p className="text-slate-400 text-xs font-semibold">Simulated Environment Portal for Andean Authorities</p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 font-bold text-xs leading-normal" id="login-error">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.org"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-semibold"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Secure Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-semibold"
                />
              </div>
            </div>

            <button
              id="btn-login-submit"
              type="submit"
              className="w-full mt-6 bg-[--color-brand-primary] hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <LogIn className="h-4 w-4 text-sky-200" />
              <span>Enter Portal</span>
            </button>
              <button
                id="btn-guest-login"
                type="button"
                onClick={handleGuest}
                className="w-full mt-3 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-2 shadow-sm"
              >
                <UserPlus className="h-4 w-4" />
                <span>Entrar como Invitado</span>
              </button>
          </form>

          {/* Navigation to sign up */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <span className="text-slate-400 text-xs font-semibold">New to this cooperative? </span>
            <button
              id="btn-navigate-register"
              onClick={onNavigateToRegister}
              className="text-teal-600 hover:text-teal-700 font-bold text-xs flex items-center gap-1 mx-auto mt-2"
            >
              <UserPlus className="h-4 w-4" />
              <span>Register New Investigator</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
