import { useState } from 'react';
import { CATEGORIES, MENU_ITEMS } from '../../data/menuData';
import styles from './MenuSection.module.scss';

function MenuSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('pizza');
  const [showAll, setShowAll] = useState(false);

  // Фильтруем блюда по выбранной категории
  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  // Если See More не нажата — показываем 3 карточки, иначе все
  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 3);

  // Переключение категорий стрелками < и >
  const handleStepCategory = (direction) => {
    const currentIndex = CATEGORIES.findIndex((c) => c.id === activeCategory);
    const nextIndex =
      (currentIndex + direction + CATEGORIES.length) % CATEGORIES.length;
    setActiveCategory(CATEGORIES[nextIndex].id);
    setShowAll(false);
  };

  return (
    <section id="menu" className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>Main Category</h2>

        {/* Ряд выбора категорий со стрелками */}
        <div className={styles.categoriesWrapper}>
          <button
            className={styles.navArrow}
            onClick={() => handleStepCategory(-1)}
            aria-label="Previous category"
          >
            ‹
          </button>

          <div className={styles.categoriesList}>
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setShowAll(false);
                  }}
                  className={`${styles.categoryCard} ${isActive ? styles.active : ''}`}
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
              {/* Иконка огонька в правом верхнем углу */}
              {product.isHot && (
                <span className={styles.hotBadge} title="Хит продаж">
                  🔥
                </span>
              )}

              {/* Выступающее фото блюда */}
              <div className={styles.imageWrapper}>
                <img
                  src={product.image}
                  alt={product.title}
                  className={styles.productImg}
                />
              </div>

              {/* Контент карточки */}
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

        {/* Кнопка See More (показывается, если в категории больше 3 блюд) */}
        {filteredItems.length > 3 && (
          <div className={styles.moreWrapper}>
            <button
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
