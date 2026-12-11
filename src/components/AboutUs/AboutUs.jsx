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
      {/* Декоративные точки по краям всей ширины экрана */}
      <span className={`${styles.edgeDot} ${styles.edgeAboutLeftTop}`} aria-hidden="true" />
      <span className={`${styles.edgeDot} ${styles.edgeAboutLeftBottom}`} aria-hidden="true" />
      <span className={`${styles.edgeDot} ${styles.edgeAboutRightTop}`} aria-hidden="true" />
      <span className={`${styles.edgeDot} ${styles.edgeAboutRightBottom}`} aria-hidden="true" />

      <div className="container">
        {/* Заголовок секции */}
        <div className={styles.header}>
          <h2 className={styles.heading}>About Us</h2>
          <div className={styles.divider} aria-hidden="true">
            <span className={styles.dividerLine} />
            <span className={styles.dividerDot} />
          </div>
        </div>

        {/* Основная 2-колоночная сетка */}
        <div className={styles.grid}>
          {/* Левая текстовая колонка */}
          <div className={styles.content}>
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
              onClick={onContactClick}
              className={styles.contactBtn}
            >
              Contact Here
            </button>
          </div>

          {/* Правая визуальная колонка с поваром */}
          <div className={styles.visual}>
            {/* Декоративные плавающие точки вокруг повара */}
            <span className={`${styles.floatDot} ${styles.dotNavyTop}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotOrange}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotTeal}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotMagenta}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotGold}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotNavyBottom}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotCoralFar}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotMintFar}`} aria-hidden="true" />

            <div className={styles.chefStage}>
              <div className={styles.chefBackdrop} />
              <img
                src="/images/chef.png"
                alt="Best Chef in Town"
                className={styles.chefImg}
              />

              {/* Всплывающая карточка Experience */}
              <div className={`${styles.infoBadge} ${styles.badgeExperience}`}>
                <div className={styles.badgeText}>
                  <strong className={styles.badgeTitle}>Experience</strong>
                  <span className={styles.badgeSub}>5 Years Experience</span>
                </div>
                <div className={styles.badgeAvatar} aria-hidden="true">
                  👨‍🍳
                </div>
              </div>

              {/* Всплывающая карточка Cook */}
              <div className={`${styles.infoBadge} ${styles.badgeCook}`}>
                <div className={styles.badgeText}>
                  <strong className={styles.badgeTitle}>Cook</strong>
                  <span className={styles.badgeSub}>Professional Level</span>
                </div>
                <div className={styles.badgeAvatar} aria-hidden="true">
                  🧑‍🍳
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
