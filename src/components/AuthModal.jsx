import React, { useState } from 'react';
import { X, BookOpen, Lock, Mail, User, Eye, EyeOff, Sparkles, CheckCircle } from 'lucide-react';

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = 'login',
  onLoginSuccess
}) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    accountType: 'buyer' // 'buyer' | 'seller'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = {
      name: formData.name || (mode === 'login' ? 'Alex Reader' : 'New Reader'),
      email: formData.email,
      role: formData.accountType
    };
    onLoginSuccess(user);
    onClose();
  };

  const handleQuickDemoLogin = (role) => {
    const demoUser = role === 'seller' ? {
      name: 'Sarah Mitchell (Seller)',
      email: 'sarah.m@readshelf.org',
      role: 'seller',
      sales: 28
    } : {
      name: 'Alex Rivera (Reader)',
      email: 'alex.r@readshelf.org',
      role: 'buyer'
    };

    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-md shadow-amber-500/20 mx-auto mb-3">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
            {mode === 'login' ? 'Welcome Back!' : 'Join ReadShelf'}
          </h2>
          <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
            {mode === 'login' ? 'Log in to manage your bookshelf and orders' : 'Join our vibrant reader & seller community'}
          </p>
        </div>

        {/* Quick Demo Login Option */}
        <div className="mb-5 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/40 space-y-2">
          <span className="text-[11px] font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            1-Click Instant Demo Profiles:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('buyer')}
              className="py-1.5 px-2 bg-white dark:bg-slate-800 hover:bg-amber-100/50 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 border border-amber-200/60 dark:border-amber-900/60 transition-colors shadow-xs"
            >
              📖 Login as Buyer
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('seller')}
              className="py-1.5 px-2 bg-white dark:bg-slate-800 hover:bg-amber-100/50 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 border border-amber-200/60 dark:border-amber-900/60 transition-colors shadow-xs"
            >
              💼 Login as Seller
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-xl bg-stone-100 dark:bg-slate-800 p-1 mb-5">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              mode === 'login'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-stone-500 hover:text-stone-800 dark:hover:text-slate-300'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              mode === 'signup'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-stone-500 hover:text-stone-800 dark:hover:text-slate-300'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. John Reader"
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-white"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={(e) => setFormData(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-1.5 text-stone-500 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-stone-300 text-amber-600" />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-amber-600 hover:underline">
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition-all active:scale-95"
          >
            {mode === 'login' ? 'Log In to ReadShelf' : 'Create Free Account'}
          </button>
        </form>

        <p className="text-center text-xs text-stone-500 mt-4">
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-amber-600 dark:text-amber-400 font-bold hover:underline"
          >
            {mode === 'login' ? 'Sign Up' : 'Log In'}
          </button>
        </p>

      </div>
    </div>
  );
}
