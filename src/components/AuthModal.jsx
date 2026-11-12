import React, { useState } from 'react';
import { 
  CloseIcon, 
  BookOpenIcon, 
  LockIcon, 
  MailIcon, 
  UserIcon, 
  EyeIcon, 
  EyeOffIcon 
} from './icons';

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = 'login',
  onLoginSuccess
}) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    accountType: 'buyer'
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
      name: 'Sarah Mitchell',
      email: 'sarah.m@readshelf.org',
      role: 'seller',
      sales: 28
    } : {
      name: 'Alex Rivera',
      email: 'alex.r@readshelf.org',
      role: 'buyer'
    };

    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div 
        className="relative w-full max-w-md bg-[#faf8f5] dark:bg-[#15181d] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] overflow-hidden flex flex-col p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-500 hover:text-stone-900 dark:hover:text-white"
          aria-label="Close dialog"
        >
          <CloseIcon size={18} />
        </button>

        {/* Brand Header */}
        <div className="text-center mb-5">
          <div className="w-10 h-10 rounded bg-[#b45309] flex items-center justify-center text-[#faf8f5] mx-auto mb-2.5">
            <BookOpenIcon size={20} />
          </div>
          <h2 id="auth-modal-title" className="font-display font-bold text-xl text-[#1c1917] dark:text-[#f4f2ed]">
            {mode === 'login' ? 'Welcome Back to ReadShelf' : 'Create Reader Account'}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            {mode === 'login' ? 'Access your bookshelf, orders, and saved listings' : 'Join our sustainable literary community'}
          </p>
        </div>

        {/* Quick Demo Profiles (No emojis) */}
        <div className="mb-4 p-3 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 block">
            Instant Test Profiles:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('buyer')}
              className="py-1.5 px-2 bg-[#faf8f5] dark:bg-[#20252c] hover:bg-[#ede8dd] rounded text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] border border-[#ded7c8] dark:border-[#2c333d]"
            >
              Reader Profile
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('seller')}
              className="py-1.5 px-2 bg-[#faf8f5] dark:bg-[#20252c] hover:bg-[#ede8dd] rounded text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] border border-[#ded7c8] dark:border-[#2c333d]"
            >
              Seller Profile
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded bg-[#ede8dd] dark:bg-[#181b20] p-0.5 mb-4 border border-[#ded7c8] dark:border-[#2c333d]">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded ${
              mode === 'login'
                ? 'bg-[#faf8f5] dark:bg-[#20252c] text-[#b45309]'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded ${
              mode === 'signup'
                ? 'bg-[#faf8f5] dark:bg-[#20252c] text-[#b45309]'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-full-name" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                Full Name
              </label>
              <div className="relative">
                <UserIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  id="auth-full-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
              Email Address
            </label>
            <div className="relative">
              <MailIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                id="auth-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                placeholder="reader@domain.org"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-password" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
              Password
            </label>
            <div className="relative">
              <LockIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={(e) => setFormData(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full pl-8 pr-8 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                {showPassword ? <EyeOffIcon size={14} /> : <EyeIcon size={14} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-0.5">
            <label className="flex items-center gap-1.5 text-stone-500 cursor-pointer">
              <input type="checkbox" defaultChecked className="accent-[#b45309]" />
              <span>Remember session</span>
            </label>
            <span className="text-stone-400 text-[11px]">
              Encrypted auth
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs uppercase tracking-wider"
          >
            {mode === 'login' ? 'Authenticate' : 'Create Free Account'}
          </button>
        </form>

        <p className="text-center text-xs text-stone-500 mt-4">
          {mode === 'login' ? "Need a ReadShelf profile? " : "Already registered? "}
          <button
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-[#b45309] font-bold hover:underline"
          >
            {mode === 'login' ? 'Register Here' : 'Sign In'}
          </button>
        </p>

      </div>
    </div>
  );
}
