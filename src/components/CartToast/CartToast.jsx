import { useEffect } from 'react';
import styles from './CartToast.module.scss';

function ToastItem({ item, onRemove, onOpenCart, onClearAll }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(item.id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [item.id, item.timestamp, onRemove]);

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <img src={item.image} alt={item.title} className={styles.image} />

      <div className={styles.info}>
        <span className={styles.badge}>Добавлено в корзину</span>
        <strong className={styles.title}>{item.title}</strong>
        <span className={styles.meta}>
          ₴{item.price} • В корзине: {item.cartQty} шт.
        </span>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.openBtn}
          onClick={() => {
            onClearAll();
            onOpenCart();
          }}
        >
          Корзина
        </button>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={() => onRemove(item.id)}
          aria-label="Закрыть уведомление"
        >
          ✕
        </button>
      </div>

      <span key={item.timestamp} className={styles.progressBar} />
    </div>
  );
}

function CartToast({ toasts = [], onRemove, onClearAll, onOpenCart }) {
  if (!toasts.length) return null;

  return (
    <div className={styles.stackContainer}>
      {toasts.map((item) => (
        <ToastItem
          key={item.id}
          item={item}
          onRemove={onRemove}
          onOpenCart={onOpenCart}
          onClearAll={onClearAll}
        />
      ))}
    </div>
  );
}

export default CartToast;
