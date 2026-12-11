import { useInView } from '../../hooks/useInView';
import styles from './AboutUs.module.scss';

function AboutUs({ onContactClick }) {
  const [sectionRef, isInView] = useInView({ threshold: 0.25 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`${styles.section} ${isInView ? styles.inView : ''}`}
    >
      <div className="container">
        {/* Заголовок секции с декоративной линией */}
        <div className={styles.header}>
          <h2 className={styles.heading}>About Us</h2>
          <div className={styles.divider} aria-hidden="true">
            <span className={styles.dividerLine} />
            <span className={styles.dividerDot} />
          </div>
        </div>

        {/* Основная двухколоночная сетка */}
        <div className={styles.grid}>
          {/* Левая колонка */}
          <div className={styles.content}>
            {/* Декоративная капсула-индикатор из макета */}
            <div className={styles.pillDecor} aria-hidden="true">
              <span className={styles.dotPeach} />
              <span className={styles.dotMint} />
              <span className={styles.pillBadge}>👨‍🍳</span>
            </div>

            <h3 className={styles.title}>
              <span className={styles.accentWord}>Meet</span> The Best
              <br />
              Chef&apos;s In The
              <br />
              Town !
            </h3>

            <button
              type="button"
              className={styles.contactBtn}
              onClick={onContactClick}
            >
              Contact Here
            </button>
          </div>

          {/* Правая колонка с поваром и плавающими карточками */}
          <div className={styles.visual}>
            {/* Декоративные цветные точки вокруг */}
            <span className={`${styles.floatDot} ${styles.dotNavyTop}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotOrange}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotTeal}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotMagenta}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotGold}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotNavyBottom}`} aria-hidden="true" />

            {/* Бордовая фигурная подложка + повар внутри одного враппера */}
            <div className={styles.chefStage}>
              <div className={styles.chefBackdrop} />
              <img
                src="/images/chef.png"
                alt="Best Chef in Town"
                className={styles.chefImg}
              />

              {/* Плашка 1: Experience */}
              <div className={`${styles.infoBadge} ${styles.badgeExperience}`}>
                <div className={styles.badgeText}>
                  <span className={styles.badgeTitle}>Experience</span>
                  <span className={styles.badgeSub}>5 Years Experience</span>
                </div>
                <div className={styles.badgeAvatar}>👨‍🍳</div>
              </div>

              {/* Плашка 2: Cook */}
              <div className={`${styles.infoBadge} ${styles.badgeCook}`}>
                <div className={styles.badgeText}>
                  <span className={styles.badgeTitle}>Cook</span>
                  <span className={styles.badgeSub}>Professional Level</span>
                </div>
                <div className={styles.badgeAvatar}>🧑‍🍳</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
