import { useState } from 'react';
import styles from './Footer.module.scss';

const ABOUT_LINKS = ['Home', 'Features', 'FAQs', 'Reviews', 'Stories'];
const PRIVACY_LINKS = ['Privacy', 'Payments', 'Policy', 'Terms & Conditions'];
const UPDATES_LINKS = ['Features', 'New Policies', 'Special offers'];

function Footer() {
  const [activeLink, setActiveLink] = useState('Home');

  return (
    <footer className={styles.footer}>
      <div className="container">
        {/* Верхняя 4-колоночная сетка */}
        <div className={styles.grid}>
          {/* Колонка 1: About */}
          <div className={styles.column}>
            <h3 className={styles.colTitle}>About</h3>
            <ul className={styles.linkList}>
              {ABOUT_LINKS.map((item) => {
                const isActive = activeLink === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setActiveLink(item)}
                      className={`${styles.linkBtn} ${
                        isActive ? styles.activeLink : ''
                      }`}
                    >
                      {isActive && <span className={styles.activeDot} />}
                      {item}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Колонка 2: Privacy */}
          <div className={styles.column}>
            <h3 className={styles.colTitle}>Privacy</h3>
            <ul className={styles.linkList}>
              {PRIVACY_LINKS.map((item) => (
                <li key={item}>
                  <a href="#privacy" onClick={(e) => e.preventDefault()} className={styles.link}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка 3: Updates */}
          <div className={styles.column}>
            <h3 className={styles.colTitle}>Updates</h3>
            <ul className={styles.linkList}>
              {UPDATES_LINKS.map((item) => (
                <li key={item}>
                  <a href="#updates" onClick={(e) => e.preventDefault()} className={styles.link}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка 4: Contact */}
          <div className={styles.column}>
            <h3 className={styles.colTitle}>Contact</h3>
            <div className={styles.contactList}>
              <a href="tel:+380000000000" className={styles.contactItem}>
                +38 (099) 123-45-67
              </a>
              <a href="tel:+380000000001" className={styles.contactItem}>
                +38 (067) 987-65-43
              </a>
              <a href="mailto:smashanddash@gmail.com" className={styles.contactItem}>
                smashanddash@gmail.com
              </a>
            </div>

            {/* Соцсети (чистые SVG) */}
            <div className={styles.socials}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className={`${styles.socialBtn} ${styles.facebook}`}
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className={`${styles.socialBtn} ${styles.instagram}`}
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className={`${styles.socialBtn} ${styles.twitter}`}
                aria-label="Twitter"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя полоса с копирайтом на всю ширину экрана */}
      <div className={styles.bottomBar}>
        <div className="container">
          <div className={styles.bottomContent}>
            <p className={styles.copyright}>
              © Copyright 2026. <strong>Smash &amp; Dash</strong> All Rights Reserved
            </p>

            <div className={styles.bottomLinks}>
              <a href="#contact" onClick={(e) => e.preventDefault()} className={styles.bottomLink}>
                Contact Us
              </a>
              <a href="#terms" onClick={(e) => e.preventDefault()} className={styles.bottomLink}>
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
