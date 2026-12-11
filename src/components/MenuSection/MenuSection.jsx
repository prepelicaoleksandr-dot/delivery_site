import { useRef, useState } from 'react';
import { CATEGORIES, MENU_ITEMS } from '../../data/menuData';
import styles from './MenuSection.module.scss';

function MenuSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('pizza');
  const [showAll, setShowAll] = useState(false);
  const sliderRef = useRef(null);

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 3);

  const activeIndex = CATEGORIES.findIndex((cat) => cat.id === activeCategory);

  // Выбор категории: на десктопе/планшете центрируем слайд, на мобилке работает сетка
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

  // Переключение по стрелкам < и > по кругу
  const handleStepCategory = (direction) => {
    const nextIndex =
      (activeIndex + direction + CATEGORIES.length) % CATEGORIES.length;
    const nextCategory = CATEGORIES[nextIndex];
    handleSelectCategory(nextCategory.id, nextIndex);
  };

  return (
    <section id="menu" className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>Main Category</h2>

        {/* Категории: слайдер на десктопе/планшете, сетка 2 колонки на мобилке */}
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

        {/* Сетка карточек блюд */}
        <div className={styles.productsGrid}>
          {visibleItems.map((product) => (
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
                    className={styles.addBtn}
                    onClick={() => onAddToCart && onAddToCart(product)}
                    aria-label={`Добавить ${product.title} в корзину`}
                  >
                    +
                  </button>
                </div>
              </div>
            </article>
          ))}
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
