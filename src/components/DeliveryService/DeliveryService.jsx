import { useInView } from '../../hooks/useInView';
import styles from './DeliveryService.module.scss';

const FEATURES = [
  {
    id: 1,
    title: '30 Minutes Delivery In Town',
    subtitle: 'Hot and fresh burgers at your doorstep in half an hour',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 14" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Freshly Smashed Daily',
    subtitle: '100% juicy beef patties & artisan brioche buns made to order',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c.5 3.5-2 5.5-2 8.5a4 4 0 0 0 8 0c0-2-1.5-4-2-5.5-.5 1.5-2 2-2 2s1-3-2-5z" />
        <path d="M8.5 14.5A4.5 4.5 0 0 0 12 22a4.5 4.5 0 0 0 3.5-7.5" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Live Courier Tracking',
    subtitle: 'Follow your rider on the map from our grill straight to you',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

function DeliveryService() {
  const [sectionRef, isInView] = useInView({ threshold: 0.25 });

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${isInView ? styles.inView : ''}`}
    >
      {/* Декоративные точки по краям всей ширины экрана */}
      <span className={`${styles.edgeDot} ${styles.edgeDelivLeftTop}`} aria-hidden="true" />
      <span className={`${styles.edgeDot} ${styles.edgeDelivLeftBottom}`} aria-hidden="true" />
      <span className={`${styles.edgeDot} ${styles.edgeDelivRightTop}`} aria-hidden="true" />
      <span className={`${styles.edgeDot} ${styles.edgeDelivRightBottom}`} aria-hidden="true" />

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
              Hot, juicy smash burgers and crispy fries delivered fast — right from our kitchen grill straight to your door.
            </p>

            <div className={styles.featuresList}>
              {FEATURES.map((item, index) => (
                <div
                  key={item.id}
                  className={styles.featureCard}
                  style={{ transitionDelay: `${0.2 + index * 0.12}s` }}
                >
                  <div className={styles.iconBox} aria-hidden="true">
                    {item.icon}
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
