import { useInView } from '../../hooks/useInView';
import styles from './BrandsStrip.module.scss';

const BRANDS = [
  { id: 3, name: 'Gamepad', src: '/images/controller.png' },
  { id: 2, name: 'Halal Certified', src: '/images/halal.png' },
  { id: 1, name: 'Valley Tavern', src: '/images/valley-tavern.png' },
  { id: 4, name: 'Java', src: '/images/java.png' },
]

function BrandsStrip() {
  const [sectionRef, isInView] = useInView({ threshold: 0.25 });

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${isInView ? styles.inView : ''}`}
    >
      <div className="container">
        <div className={styles.row}>
          {BRANDS.map((brand, index) => (
            <div
              key={brand.id}
              className={styles.item}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <img src={brand.src} alt={brand.name} className={styles.logo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsStrip;
