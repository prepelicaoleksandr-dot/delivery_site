import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.scss';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/#' },
  { id: 'menu', label: 'Menu', href: '/#menu' },
  { id: 'dishes', label: 'Dishes', href: '/#dishes' },
  { id: 'restaurants', label: 'Restaurants', href: '/#restaurants' },
  { id: 'about', label: 'About us', href: '/#about' },
];

function Header({ cartCount = 0, user, isDark = false, onOpenCart, onOpenSearch, onOpenAuth }) {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth > 992) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  const handleLinkClick = (id) => {
    setActiveTab(id);
    setIsMenuOpen(false);
  };

  const getDashboardLabel = () => {
    if (!user) return '';
    if (user.role === 'admin') return '👑 Admin';
    if (user.role === 'courier') return '🛵 Courier';
    return `👤 ${user.name}`;
  };

  return (
    <header className={`${styles.header} ${isDark ? styles.darkHeader : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={() => handleLinkClick('home')}>
          <span className={styles.logoBadge}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <g className={styles.burgerIcon}>
                <path
                  d="M5 10C5 6.68629 8.13401 4 12 4C15.866 4 19 6.68629 19 10H5Z"
                  fill="#18181b"
                />
                <rect x="4" y="12" width="16" height="3" rx="1.5" fill="#c81010" />
                <path
                  d="M5 17H19V18C19 19.1046 18.1046 20 17 20H7C5.89543 20 5 19.1046 5 18V17Z"
                  fill="#18181b"
                />
              </g>
              <g className={styles.speedLines}>
                <path d="M1.5 12H3.5" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                <path d="M2 15.5H4" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
              </g>
            </svg>
          </span>
          <span className={styles.logoText}>
            Smash <span className={styles.logoAmp}>&amp;</span> Dash
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => handleLinkClick(item.id)}
              className={`${styles.navLink} ${activeTab === item.id ? styles.active : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} onClick={onOpenSearch} aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
          </button>

          <button className={styles.iconBtn} onClick={onOpenCart} aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </button>

          {user ? (
            <Link to="/dashboard" className={styles.loginBtn}>
              {getDashboardLabel()}
            </Link>
          ) : (
            <button className={styles.loginBtn} onClick={onOpenAuth}>
              Login
            </button>
          )}

          <button
            className={styles.burgerBtn}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className={`${styles.backdrop} ${isMenuOpen ? styles.backdropOpen : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`${styles.drawer} ${isMenuOpen ? styles.drawerOpen : ''}`}
        inert={!isMenuOpen}
      >
        <div className={styles.drawerHeader}>
          <span className={styles.drawerTitle}>Menu</span>
          <button
            className={styles.closeBtn}
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className={styles.drawerNav} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => handleLinkClick(item.id)}
              className={`${styles.drawerLink} ${activeTab === item.id ? styles.drawerLinkActive : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.drawerFooter}>
          {user ? (
            <Link
              to="/dashboard"
              className={styles.drawerLoginBtn}
              onClick={() => setIsMenuOpen(false)}
            >
              {getDashboardLabel()} • Dashboard
            </Link>
          ) : (
            <button
              className={styles.drawerLoginBtn}
              onClick={() => {
                setIsMenuOpen(false);
                onOpenAuth?.();
              }}
            >
              Login / Sign Up
            </button>
          )}
        </div>
      </aside>
    </header>
  );
}

export default Header;
