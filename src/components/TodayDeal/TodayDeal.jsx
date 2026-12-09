import styles from './TodayDeal.module.scss';

const DEAL_PRODUCT = {
  id: 'today-deal-double-cheese',
  title: 'Double Cheese Burger',
  price: 7.99,
  oldPrice: 9.99,
  image: '/images/deal-burger.png',
};

function TodayDeal({ onAddToCart }) {
  return (
    <section className={styles.section}>
      <div className="container">
        {/* Заголовок секции */}
        <h2 className={styles.heading}>
          Today Deal <span role="img" aria-label="yummy">😋</span>
        </h2>

        {/* Красный промо-баннер */}
        <div
          className={styles.banner}
          onClick={() => onAddToCart && onAddToCart(DEAL_PRODUCT)}
          role="button"
          tabIndex={0}
          title="Нажмите, чтобы добавить акционный бургер в корзину"
        >
          {/* Левая текстовая часть */}
          <div className={styles.info}>
            <div className={styles.offerRow}>
              <span className={styles.offerText}>Sale Offer 20% Off</span>
              <span className={styles.partyIcon} role="img" aria-label="party">🎉</span>
            </div>

            <h3 className={styles.title}>Double Cheese Burger</h3>

            <p className={styles.description}>
              Get This most Delicious Burger Now and Quench Your Hunger with Friends Now.
            </p>
          </div>

          {/* Правая часть: бургер, выходящий за рамки плашки */}
          <div className={styles.visual}>
            <img
              src="/images/today-burger.png"
              alt="Double Cheese Burger"
              className={styles.burgerImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default TodayDeal;
