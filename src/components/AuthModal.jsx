import { api } from '../lib/api';
import React, { useState } from 'react';
import { CloseIcon, BookOpenIcon, LockIcon, MailIcon, UserIcon, EyeIcon, EyeOffIcon } from './icons';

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
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (!isOpen) return null;

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const user = await api.authenticate(mode, formData);
      onLoginSuccess(user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div 
        className="relative max-h-[92dvh] overflow-y-auto w-full max-w-md bg-[var(--rs-color-bg)] rounded-[var(--rs-border-radius-xl)] border border-[var(--rs-border-width)] border-[var(--rs-color-border)] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded border border-transparent hover:border-[var(--rs-color-border)] text-[var(--rs-color-text-muted)] hover:text-[var(--rs-color-text)]"
          aria-label="Close dialog"
        >
          <CloseIcon size={18} />
        </button>

        <div className="text-center mb-5">
          <div className="w-10 h-10 rounded bg-[var(--rs-color-accent)] flex items-center justify-center text-white mx-auto mb-2.5">
            <BookOpenIcon size={20} />
          </div>
          <h2 id="auth-modal-title" className="font-display font-bold text-xl text-[var(--rs-color-text)]">
            {mode === 'login' ? 'Welcome Back to ReadShelf' : 'Create Reader Account'}
          </h2>
          <p className="text-[var(--rs-text-xs)] text-[var(--rs-color-text-muted)] mt-0.5">
            {mode === 'login' ? 'Access your bookshelf, orders, and saved listings' : 'Join our sustainable literary community'}
          </p>
        </div>

        <div className="flex rounded bg-[var(--rs-color-surface-soft)] p-0.5 mb-4 border border-[var(--rs-color-border)]">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-1.5 text-[var(--rs-text-xs)] font-semibold rounded ${
              mode === 'login'
                ? 'bg-[var(--rs-color-bg)] text-[var(--rs-color-accent)]'
                : 'text-[var(--rs-color-text-muted)]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 py-1.5 text-[var(--rs-text-xs)] font-semibold rounded ${
              mode === 'signup'
                ? 'bg-[var(--rs-color-bg)] text-[var(--rs-color-accent)]'
                : 'text-[var(--rs-color-text-muted)]'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-full-name" className="text-[var(--rs-text-xs)] font-semibold text-[var(--rs-color-text)] block mb-1">
                Full Name
              </label>
              <div className="relative">
                <UserIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--rs-color-text-muted)]" />
                <input
                  id="auth-full-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full pl-8 pr-3 py-1.5 text-[var(--rs-text-xs)] bg-[var(--rs-color-surface-soft)] rounded border border-[var(--rs-color-border)] text-[var(--rs-color-text)] focus:outline-none focus:border-[var(--rs-color-accent)]"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="text-[var(--rs-text-xs)] font-semibold text-[var(--rs-color-text)] block mb-1">
              Email Address
            </label>
            <div className="relative">
              <MailIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--rs-color-text-muted)]" />
              <input
                id="auth-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                placeholder="reader@domain.org"
                className="w-full pl-8 pr-3 py-1.5 text-[var(--rs-text-xs)] bg-[var(--rs-color-surface-soft)] rounded border border-[var(--rs-color-border)] text-[var(--rs-color-text)] focus:outline-none focus:border-[var(--rs-color-accent)]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-password" className="text-[var(--rs-text-xs)] font-semibold text-[var(--rs-color-text)] block mb-1">
              Password
            </label>
            <div className="relative">
              <LockIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--rs-color-text-muted)]" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={(e) => setFormData(p => ({ ...p, password: e.target.value }))}
                placeholder="Password"
                className="w-full pl-8 pr-8 py-1.5 text-[var(--rs-text-xs)] bg-[var(--rs-color-surface-soft)] rounded border border-[var(--rs-color-border)] text-[var(--rs-color-text)] focus:outline-none focus:border-[var(--rs-color-accent)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--rs-color-text-muted)] hover:text-[var(--rs-color-text)]"
              >
                {showPassword ? <EyeOffIcon size={14} /> : <EyeIcon size={14} />}
              </button>
            </div>
          </div>

          {mode === 'signup' && <label className="block text-sm">
            Confirm password
            <input required type="password" autoComplete="new-password" className="block border rounded p-2 bg-transparent"
              value={formData.confirmPassword} onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })} />
            <small>Use 10 or more characters with uppercase, lowercase and a number.</small>
          </label>}
          {error && <p role="alert">{error}</p>}
          <button
            type="submit" disabled={busy}
            className="w-full py-2.5 px-4 rounded-md bg-[var(--rs-color-accent)] hover:bg-[var(--rs-color-accent-hover)] text-white font-semibold text-[var(--rs-text-xs)] uppercase tracking-wider"
          >
            {mode === 'login' ? 'Authenticate' : 'Create Free Account'}
          </button>
        </form>

        <p className="text-center text-[var(--rs-text-xs)] text-[var(--rs-color-text-muted)] mt-4">
          {mode === 'login' ? "Need a ReadShelf profile? " : "Already registered? "}
          <button
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-[var(--rs-color-accent)] font-bold hover:underline"
          >
            {mode === 'login' ? 'Register Here' : 'Sign In'}
          </button>
        </p>

      </div>
    </div>
  );
}
