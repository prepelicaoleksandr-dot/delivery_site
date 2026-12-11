import { useState, useEffect } from 'react';
import styles from './AuthModal.module.scss';

function AuthModal({ isOpen, onClose, onLogin, onRegister, onLoginAsDemo }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    if (mode === 'login') {
      onLogin({ email, password });
    } else {
      onRegister({ name, email, password });
    }

    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  const handleDemoClick = (role) => {
    onLoginAsDemo(role);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tab} ${mode === 'login' ? styles.activeTab : ''}`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`${styles.tab} ${mode === 'register' ? styles.activeTab : ''}`}
            onClick={() => setMode('register')}
          >
            Sign Up
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label className={styles.field}>
              <span>Your Name</span>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
          )}

          <label className={styles.field}>
            <span>Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className={styles.field}>
            <span>Password</span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button type="submit" className={styles.submitBtn}>
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className={styles.demoSection}>
          <span className={styles.demoLabel}>Quick Demo Access (1-click):</span>
          <div className={styles.demoButtons}>
            <button
              type="button"
              onClick={() => handleDemoClick('customer')}
              className={styles.demoBtn}
            >
              🍔 Client
            </button>
            <button
              type="button"
              onClick={() => handleDemoClick('courier')}
              className={styles.demoBtn}
            >
              🛵 Courier
            </button>
            <button
              type="button"
              onClick={() => handleDemoClick('admin')}
              className={`${styles.demoBtn} ${styles.demoAdmin}`}
            >
              👑 Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthModal;
