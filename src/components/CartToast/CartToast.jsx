import { useEffect } from 'react';
import styles from './CartToast.module.scss';

function CartToast({ toast, onClose, onOpenCart }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <img
        src={toast.image}
        alt={toast.title}
        className={styles.image}
      />

      <div className={styles.info}>
        <span className={styles.badge}>Добавлено в корзину</span>
        <strong className={styles.title}>{toast.title}</strong>
        <span className={styles.meta}>
          ₴{toast.price} • В корзине: {toast.quantity} шт.
        </span>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.openBtn}
          onClick={() => {
            onClose();
            onOpenCart();
          }}
        >
          Корзина
        </button>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Закрыть уведомление"
        >
          ✕
        </button>
      </div>

      <span key={toast.timestamp} className={styles.progressBar} />
    </div>
  );
}

export default CartToast;
