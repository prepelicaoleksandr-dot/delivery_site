import { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './Newsletter.module.scss';

function Newsletter() {
  const [sectionRef, isInView] = useInView({ threshold: 0.25 });
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${isInView ? styles.inView : ''}`}
    >
      <div className="container">
        <div className={styles.card}>
          {/* Бургер сверху по центру (внутри padding-top секции) */}
          <div className={styles.burgerWrapper}>
            <img
              src="/images/today-burger.png"
              alt="Double Cheese Burger"
              className={styles.burgerImg}
            />
          </div>

          {/* Заголовок с хлопушкой */}
          <div className={styles.header}>
            <span className={styles.partyIcon} role="img" aria-hidden="true">
              🎉
            </span>
            <h2 className={styles.title}>
              Subscribe To Get 20% Off on{' '}
              <br />
              your First Order
            </h2>
          </div>

          <p className={styles.subtitle}>
            Get exclusive burger deals, promo codes and fresh menu updates straight to your inbox.
          </p>

          {/* Форма подписки или сообщение об успехе */}
          {subscribed ? (
            <div className={styles.successBox}>
              <span>🎉 Спасибо за подписку! Твой промокод на скидку 20%:</span>
              <strong className={styles.promoCode}>SMASH20</strong>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email"
                className={styles.input}
                aria-label="Enter Your Email"
              />
              <button type="submit" className={styles.submitBtn}>
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
