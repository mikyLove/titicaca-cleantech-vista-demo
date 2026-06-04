import React, { useState } from 'react';
import { Droplet, Mail, Lock, User as UserIcon, Award, UserPlus, ArrowLeft } from 'lucide-react';
import { User } from '../types';

interface RegisterProps {
  onRegisterSuccess: (user: User) => void;
  onNavigateToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onNavigateToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialty, setSpecialty] = useState('Eutrophication');
  const [role, setRole] = useState('Research Fellow');
  const [errorMsg, setErrorMsg] = useState('');

  const specialties = [
    'Eutrophication',
    'Heavy Metal Contamination',
    'Hydrobiology & Ichthyology',
    'Andean Climatology',
    'Microplastics Assessment',
  ];

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('All registration fields are required.');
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

    // Verify duplication
    const duplicate = usersList.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (duplicate) {
      setErrorMsg('This investigator email is already registered on this portal.');
      return;
    }

    // Random stylish scientific avatar
    const avatars = [
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
    ];
    const pickedAvatar = avatars[Math.floor(Math.random() * avatars.length)];

    const newUser: User = {
      email: email.toLowerCase().trim(),
      name: name.trim(),
      role: role,
      specialty: specialty,
      avatarUrl: pickedAvatar
    };

    // Save to localStorage
    usersList.push(newUser);
    localStorage.setItem('titicaca_users', JSON.stringify(usersList));

    // trigger success auto-login
    onRegisterSuccess(newUser);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4" id="register-layout">
      <div className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2">
        
        {/* Left branding pane */}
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

          <div className="z-10 space-y-4 mt-12 md:mt-0">
            <h4 className="font-bold text-md text-white">Simulated Row Level Security</h4>
            <p className="text-slate-300 text-xs leading-relaxed">
              When you enroll as a fresh investigator, your workspace loads completely empty. Any reports you subsequently draft are bound precisely to your email, simulating a Postgres RLS database policy.
            </p>
          </div>

          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
        </div>

        {/* Right formulary pane */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="space-y-2 mb-6">
            <h3 className="font-bold text-xl text-slate-900">Enlist Investigator</h3>
            <p className="text-slate-400 text-xs font-semibold">Join the collaborative ecological watershed pool</p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 font-bold text-xs" id="register-error">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            {/* Name */}
            <div className="flex flex-col gap-1">
              <label className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Full Scientific Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Elena Rostova"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-semibold"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">University / Affiliation Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. elena@unsa.edu.pe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-semibold"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="reg-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-semibold"
                />
              </div>
            </div>

            {/* Specialty dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Scientific Specialty</label>
              <div className="relative">
                <Award className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <select
                  id="reg-specialty"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-755 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-semibold appearance-none"
                >
                  {specialties.map((spec, i) => (
                    <option key={i} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              id="btn-register-submit"
              type="submit"
              className="w-full mt-4 bg-[--color-brand-primary] hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl transition-all text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <UserPlus className="h-4 w-4 text-sky-200" />
              <span>Enroll Researcher</span>
            </button>
          </form>

          {/* Return button */}
          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <button
              id="btn-navigate-login"
              onClick={onNavigateToLogin}
              className="text-slate-500 hover:text-slate-700 font-bold text-xs flex items-center gap-1.5 mx-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Sign In</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
