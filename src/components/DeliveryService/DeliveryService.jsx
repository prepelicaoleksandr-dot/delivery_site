import { useInView } from '../../hooks/useInView';
import styles from './DeliveryService.module.scss';

const FEATURES = [
  {
    id: 1,
    title: '30 minutes delivery in town',
    subtitle: '30 minutes delivery in town',
    icon: '🛵',
  },
  {
    id: 2,
    title: '30 minutes delivery in town',
    subtitle: '30 minutes delivery in town',
    icon: '🛵',
  },
  {
    id: 3,
    title: '30 minutes delivery in town',
    subtitle: '30 minutes delivery in town',
    icon: '🛵',
  },
];

function DeliveryService() {
  const [sectionRef, isInView] = useInView({ threshold: 0.25 });

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${isInView ? styles.inView : ''}`}
    >
      <div className="container">
        <div className={styles.grid}>
          {/* Левая визуальная колонка с девушкой-курьером */}
          <div className={styles.visual}>
            <span className={`${styles.floatDot} ${styles.dotNavy}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotMagenta}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotOrange}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotTeal}`} aria-hidden="true" />
            <span className={`${styles.floatDot} ${styles.dotGold}`} aria-hidden="true" />

            <div className={styles.girlStage}>
              <div className={styles.girlBackdrop} />
              <img
                src="/images/courier.png"
                alt="Food Delivery Service Courier"
                className={styles.girlImg}
              />
            </div>
          </div>

          {/* Правая текстовая колонка и список преимуществ */}
          <div className={styles.content}>
            <h2 className={styles.title}>Food Delivery Service</h2>

            <p className={styles.description}>
              Chiken Fajita is the most Popular Dish Of this Resturant and It is very Popular In these days
            </p>

            <div className={styles.featuresList}>
              {FEATURES.map((item, index) => (
                <div
                  key={item.id}
                  className={styles.featureCard}
                  style={{ transitionDelay: `${0.2 + index * 0.12}s` }}
                >
                  <div className={styles.iconBox}>
                    <span className={styles.iconEmoji} role="img" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>

                  <div className={styles.featureText}>
                    <h3 className={styles.featureTitle}>{item.title}</h3>
                    <p className={styles.featureSub}>{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DeliveryService;
