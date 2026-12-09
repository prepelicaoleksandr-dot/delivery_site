import styles from './Hero.module.scss';

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        {/* Левая колонка: Заголовок, описание, кнопка */}
        <div className={styles.content}>
          <div className={styles.titleWrapper}>
            <span className={styles.scriptSuper}>Super</span>
            <h1 className={styles.title}>
              <span className={styles.titleTop}>Delicious</span>
              <span className={styles.titleMain}>Burger</span>
              <span className={styles.titleBottom}>
                Deal
                <span className={styles.scriptOffer}>Limited offer</span>
              </span>
            </h1>
          </div>

          <p className={styles.subtitle}>
            Every bite a taste of heaven, Our burgers, a culinary dream, Pure burger perfection, now!
          </p>

          <a href="#menu" className={styles.orderBtn}>
            <span className={styles.btnIcon}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            ORDER NOW
          </a>
        </div>

        {/* Правая колонка: Бургер, перцы и бейджи */}
        <div className={styles.visual}>
          {/* Бейдж слева от бургера */}
          <div className={styles.deliveryBadge}>
            <strong>Free</strong>
            <span>Home delivery</span>
            <svg className={styles.arrowLeft} width="45" height="65" viewBox="0 0 45 65" fill="none">
              <path d="M40 60C15 60 10 35 22 5M22 5L14 12M22 5L29 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Сцена с бургером и парящими перцами */}
          <div className={styles.burgerStage}>
            <img
              src="/images/hero-burger.png"
              alt="Super Delicious Burger"
              className={styles.burgerImg}
            />
            <img
              src="/images/pepers.png"
              alt=""
              aria-hidden="true"
              className={styles.peppersImg}
            />
          </div>

          {/* Бейдж справа от бургера */}
          <div className={styles.discountBadge}>
            <span className={styles.scriptUpTo}>Up to</span>
            <strong className={styles.percent}>50%</strong>
            <span className={styles.scriptDiscount}>Discount</span>
            <svg className={styles.arrowRight} width="40" height="65" viewBox="0 0 40 65" fill="none">
              <path d="M5 60C28 55 32 30 18 5M18 5L12 14M18 5L27 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;