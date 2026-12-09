import styles from './Header.module.scss';

function Header({ cartCount = 0, onOpenCart }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {/* Логотип */}
        <a href="#" className={styles.logo} onClick={() => setActiveTab('home')}>
          <span className={styles.logoBadge}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              {/* Группа бургера */}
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
              {/* Линии скорости (Dash) */}
              <g className={styles.speedLines}>
                <path d="M1.5 12H3.5" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                <path d="M2 15.5H4" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
              </g>
            </svg>
          </span>
          <span className={styles.logoText}>
            Smash <span className={styles.logoAmp}>&amp;</span> Dash
          </span>
        </a>

        {/* Навигация по центру */}
        <nav className={styles.nav}>
          <a href="#" className={`${styles.navLink} ${styles.active}`}>Home</a>
          <a href="#menu" className={styles.navLink}>Menu</a>
          <a href="#dishes" className={styles.navLink}>Dishes</a>
          <a href="#restaurants" className={styles.navLink}>Resturants</a>
          <a href="#about" className={styles.navLink}>About us</a>
        </nav>

        {/* Правый блок: Поиск, Корзина, Login */}
        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Search">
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

          <button className={styles.loginBtn}>Login</button>
        </div>
      </div>
    </header>
  );
}

export default Header;