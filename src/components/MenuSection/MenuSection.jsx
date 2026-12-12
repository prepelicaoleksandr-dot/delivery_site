import { useRef, useState } from 'react';
import { CATEGORIES } from '../../data/menuData';
import styles from './MenuSection.module.scss';

function MenuSection({ menuItems = [], onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('pizza');
  const [showAll, setShowAll] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const sliderRef = useRef(null);
  const timerRef = useRef(null);

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory && item.isAvailable !== false
  );

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 3);
  const activeIndex = CATEGORIES.findIndex((cat) => cat.id === activeCategory);

  const handleSelectCategory = (categoryId, index) => {
    setActiveCategory(categoryId);
    setShowAll(false);

    if (window.innerWidth > 640) {
      const cardElement = sliderRef.current?.children[index];
      cardElement?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  };

  const handleStepCategory = (direction) => {
    const nextIndex =
      (activeIndex + direction + CATEGORIES.length) % CATEGORIES.length;
    const nextCategory = CATEGORIES[nextIndex];
    handleSelectCategory(nextCategory.id, nextIndex);
  };

  const handleAddClick = (product) => {
    if (!onAddToCart) return;
    onAddToCart(product);
    setAddedId(product.id);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setAddedId(null);
    }, 900);
  };

  return (
    <section id="menu" className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>Main Category</h2>

        <div className={styles.categoriesWrapper}>
          <button
            type="button"
            className={styles.navArrow}
            onClick={() => handleStepCategory(-1)}
            aria-label="Previous category"
          >
            ‹
          </button>

          <div className={styles.categoriesList} ref={sliderRef}>
            {CATEGORIES.map((cat, index) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => handleSelectCategory(cat.id, index)}
                  className={`${styles.categoryCard} ${
                    isActive ? styles.active : ''
                  }`}
                >
                  <div className={styles.catIconBox}>
                    <span className={styles.catEmoji}>{cat.icon}</span>
                  </div>
                  <span className={styles.catName}>{cat.name}</span>
                  <span className={styles.catArrow}>›</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={styles.navArrow}
            onClick={() => handleStepCategory(1)}
            aria-label="Next category"
          >
            ›
          </button>
        </div>

        <div className={styles.productsGrid}>
          {visibleItems.map((product) => {
            const isAdded = addedId === product.id;
            return (
              <article key={product.id} className={styles.productCard}>
                {product.isHot && (
                  <span className={styles.hotBadge} title="Хит продаж">
                    🔥
                  </span>
                )}

                <div className={styles.imageWrapper}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className={styles.productImg}
                  />
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.productTitle}>{product.title}</h3>

                  <div className={styles.stars}>
                    {'★'.repeat(product.rating)}
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.priceBox}>
                      {product.oldPrice && (
                        <span className={styles.oldPrice}>₴{product.oldPrice}</span>
                      )}
                      <span className={styles.price}>₴{product.price}</span>
                    </div>

                    <button
                      type="button"
                      className={`${styles.addBtn} ${isAdded ? styles.addBtnAdded : ''}`}
                      onClick={() => handleAddClick(product)}
                      aria-label={`Добавить ${product.title} в корзину`}
                    >
                      {isAdded ? '✓' : '+'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredItems.length > 3 && (
          <div className={styles.moreWrapper}>
            <button
              type="button"
              className={styles.seeMoreBtn}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Less' : 'See More'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default MenuSection;
