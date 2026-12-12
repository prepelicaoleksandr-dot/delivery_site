import { useState } from 'react';
import { CATEGORIES } from '../../data/menuData';
import styles from '../DashboardPage.module.scss';

const EMPTY_FORM = {
  title: '',
  category: 'burgers',
  price: '',
  oldPrice: '',
  rating: 5,
  image: '/images/hero-burger.png',
  isHot: false,
  isAvailable: true,
};

function AdminMenuManager({ menu }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const menuItems = menu?.menuItems || [];

  const handleEditClick = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      price: item.price,
      oldPrice: item.oldPrice || '',
      rating: item.rating || 5,
      image: item.image || '/images/hero-burger.png',
      isHot: Boolean(item.isHot),
      isAvailable: item.isAvailable !== false,
    });
    setFormError('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError('Введите название блюда');
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      setFormError('Укажите корректную цену (> 0)');
      return;
    }

    const payload = {
      title: form.title.trim(),
      category: form.category,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      rating: Number(form.rating) || 5,
      image: form.image.trim() || '/images/hero-burger.png',
      isHot: Boolean(form.isHot),
      isAvailable: Boolean(form.isAvailable),
    };

    if (editingId) {
      menu?.updateDish(editingId, payload);
    } else {
      menu?.addDish(payload);
    }

    handleCancelEdit();
  };

  return (
    <div>
      <div className={styles.menuHeaderRow}>
        <h2 className={styles.sectionTitle}>Каталог блюд ({menuItems.length})</h2>
        <button
          type="button"
          className={styles.resetBtn}
          onClick={() => {
            menu?.resetMenu();
            handleCancelEdit();
          }}
        >
          ↺ Сбросить к дефолту
        </button>
      </div>

      <form className={styles.dishForm} onSubmit={handleSubmit}>
        <h3 className={styles.formTitle}>
          {editingId ? 'Редактировать блюдо' : 'Добавить новое блюдо'}
        </h3>

        <div className={styles.formGrid}>
          <input
            type="text"
            placeholder="Название (например, Bacon BBQ Burger)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={styles.formInput}
          />

          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={styles.formInput}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            placeholder="Цена ₴ *"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className={styles.formInput}
          />

          <input
            type="number"
            min="1"
            placeholder="Старая цена ₴ (необязательно)"
            value={form.oldPrice}
            onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
            className={styles.formInput}
          />

          <select
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className={styles.formInput}
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                Рейтинг: {'★'.repeat(r)} ({r})
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Путь к фото (/images/hero-burger.png)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className={styles.formInput}
          />
        </div>

        <div className={styles.formBottom}>
          <div className={styles.checkboxRow}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={form.isHot}
                onChange={(e) => setForm({ ...form, isHot: e.target.checked })}
              />
              <span>🔥 Хит продаж</span>
            </label>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={form.isAvailable}
                onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
              />
              <span>✅ В наличии на витрине</span>
            </label>
          </div>

          <div className={styles.formActions}>
            {editingId && (
              <button
                type="button"
                className={styles.cancelEditBtn}
                onClick={handleCancelEdit}
              >
                Отмена
              </button>
            )}
            <button type="submit" className={styles.saveDishBtn}>
              {editingId ? 'Сохранить изменения' : '+ Добавить в меню'}
            </button>
          </div>
        </div>

        {formError && <p className={styles.formError}>{formError}</p>}
      </form>

      <div className={styles.dishesGrid}>
        {menuItems.map((item) => {
          const isAvail = item.isAvailable !== false;
          return (
            <article
              key={item.id}
              className={`${styles.dishCard} ${!isAvail ? styles.dishHidden : ''}`}
            >
              <img src={item.image} alt={item.title} className={styles.dishImg} />

              <div className={styles.dishInfo}>
                <div className={styles.dishTop}>
                  <span className={styles.dishCat}>{item.category.toUpperCase()}</span>
                  {item.isHot && <span>🔥</span>}
                </div>

                <h4 className={styles.dishTitle}>{item.title}</h4>

                <div className={styles.dishPriceRow}>
                  <strong>₴{item.price}</strong>
                  {item.oldPrice && <span>₴{item.oldPrice}</span>}
                  <small>{'★'.repeat(item.rating)}</small>
                </div>

                <div className={styles.dishActions}>
                  <button
                    type="button"
                    className={`${styles.availToggle} ${
                      isAvail ? styles.availOn : styles.availOff
                    }`}
                    onClick={() => menu?.updateDish(item.id, { isAvailable: !isAvail })}
                  >
                    {isAvail ? 'В наличии' : 'Скрыто'}
                  </button>

                  <button
                    type="button"
                    className={styles.editDishBtn}
                    onClick={() => handleEditClick(item)}
                  >
                    ✏️
                  </button>

                  <button
                    type="button"
                    className={styles.deleteDishBtn}
                    onClick={() => menu?.deleteDish(item.id)}
                    aria-label={`Удалить ${item.title}`}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default AdminMenuManager;
