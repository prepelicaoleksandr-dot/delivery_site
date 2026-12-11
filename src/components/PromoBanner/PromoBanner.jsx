import { useInView } from '../../hooks/useInView';
import styles from './PromoBanner.module.scss';

function PromoBanner({
  hasPattern = false,
  sectionTitle,
  sectionEmoji,
  offerText,
  offerEmoji,
  offerIconImg,
  highlightTitle,
  title,
  description,
  image,
  smokeImage,
  imageAlt,
  variant = 'burger',
  onClick,
}) {
  const [sectionRef, isInView] = useInView({ threshold: 0.25 });
  const isClickable = Boolean(onClick);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${isInView ? styles.inView : ''}`}
    >
      {hasPattern && (
        <img
          src="/svg/Vector.svg"
          alt=""
          aria-hidden="true"
          className={styles.bgPattern}
        />
      )}

      <div className="container">
        {sectionTitle && (
          <h2 className={styles.heading}>
            {sectionTitle}{' '}
            {sectionEmoji && (
              <span role="img" aria-hidden="true">
                {sectionEmoji}
              </span>
            )}
          </h2>
        )}

        <div
          className={`${styles.banner} ${!isClickable ? styles.staticBanner : ''}`}
          onClick={onClick}
          role={isClickable ? 'button' : undefined}
          tabIndex={isClickable ? 0 : undefined}
          onKeyDown={(e) => {
            if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onClick();
            }
          }}
        >
          <div className={styles.info}>
            <div className={styles.offerRow}>
              <span className={styles.offerText}>{offerText}</span>
              {offerIconImg ? (
                <img
                  src={offerIconImg}
                  alt=""
                  className={styles.offerCustomIcon}
                />
              ) : (
                offerEmoji && (
                  <span className={styles.offerIcon} role="img" aria-hidden="true">
                    {offerEmoji}
                  </span>
                )
              )}
            </div>

            <h3 className={styles.title}>
              {highlightTitle && (
                <span className={styles.highlight}>{highlightTitle} </span>
              )}
              {title}
            </h3>

            <p className={styles.description}>{description}</p>
          </div>

          <div className={styles.visual}>
            {smokeImage && (
              <img
                src={smokeImage}
                alt=""
                aria-hidden="true"
                className={styles.smokeImg}
              />
            )}

            <img
              src={image}
              alt={imageAlt || title}
              className={`${styles.visualImg} ${
                variant === 'courier' ? styles.courierImg : styles.burgerImg
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
