import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './CartDrawer.module.scss';

function CartDrawer({ isOpen, onClose, cart, user, onCheckout, onOpenAuth }) {
  const [promoInput, setPromoInput] = useState(cart.promoCode || '');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  useEffect(() => {
    if (user?.name && !customerName) setCustomerName(user.name);
  }, [user, customerName]);

  useEffect(() => {
    setPromoInput(cart.promoCode || '');
  }, [cart.promoCode]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && handleClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const handleClose = () => {
    setFormError('');
    setCreatedOrder(null);
    onClose();
  };

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    cart.applyPromoCode(promoInput);
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (cart.items.length === 0) return;
    if (!address.trim()) {
      setFormError('Укажите адрес доставки');
      return;
    }

    const newOrder = onCheckout({
      customerName: customerName.trim() || user?.name || 'Guest Customer',
      customerEmail: user?.email || 'guest@smash.ua',
      address: address.trim(),
      items: cart.items.map(({ id, title, price, quantity }) => ({
        id,
        title,
        price,
        quantity,
      })),
      subtotal: cart.subtotal,
      discount: cart.discountAmount,
      promoCode: cart.promoCode || null,
      total: cart.total,
    });

    cart.clearCart();
    setFormError('');
    setCreatedOrder(newOrder);
  };

  return (
    <>
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ''}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        aria-label="Корзина заказа"
        inert={!isOpen}
      >
        <div className={styles.header}>
          <div className={styles.headerTitleBox}>
            <h2 className={styles.title}>Your Cart</h2>
            {cart.totalCount > 0 && (
              <span className={styles.countPill}>{cart.totalCount}</span>
            )}
          </div>
          <button type="button" className={styles.closeBtn} onClick={handleClose} aria-label="Закрыть корзину">
            ✕
          </button>
        </div>

        {createdOrder ? (
          <div className={styles.successState}>
            <div className={styles.successIcon}>🎉</div>
            <h3 className={styles.successTitle}>Заказ {createdOrder.id} принят!</h3>
            <p className={styles.successText}>
              Кухня получила ваш заказ на сумму <strong>₴{createdOrder.total}</strong>.
              Доставим по адресу: <span>{createdOrder.address}</span>.
            </p>
            <div className={styles.successActions}>
              {user ? (
                <Link to="/dashboard" className={styles.primaryBtn} onClick={handleClose}>
                  Отследить в Dashboard
                </Link>
              ) : (
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => {
                    handleClose();
                    onOpenAuth?.();
                  }}
                >
                  Войти в Dashboard (Demo)
                </button>
              )}
              <button type="button" className={styles.secondaryBtn} onClick={handleClose}>
                Вернуться в меню
              </button>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🍔</div>
            <h3 className={styles.emptyTitle}>Корзина пока пуста</h3>
            <p className={styles.emptyText}>
              Добавьте сочный бургер, пиццу или напиток из меню — привезём горячим!
            </p>
            <a href="/#menu" className={styles.primaryBtn} onClick={handleClose}>
              Перейти в меню
            </a>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.itemsList}>
              {cart.items.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <img src={item.image} alt={item.title} className={styles.itemImg} />
                  <div className={styles.itemInfo}>
                    <div className={styles.itemTop}>
                      <h4 className={styles.itemTitle}>{item.title}</h4>
                      <button
                        type="button"
                        className={styles.removeBtn}
                        onClick={() => cart.removeItem(item.id)}
                        aria-label={`Удалить ${item.title}`}
                      >
                        ✕
                      </button>
                    </div>
                    <div className={styles.itemBottom}>
                      <span className={styles.itemPrice}>₴{item.price * item.quantity}</span>
                      <div className={styles.qtyControls}>
                        <button type="button" className={styles.qtyBtn} onClick={() => cart.updateQuantity(item.id, -1)}>−</button>
                        <span className={styles.qtyValue}>{item.quantity}</span>
                        <button type="button" className={styles.qtyBtn} onClick={() => cart.updateQuantity(item.id, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.promoBox}>
              {cart.promoCode ? (
                <div className={styles.promoApplied}>
                  <span>Промокод <strong>{cart.promoCode}</strong> (−20%) применён</span>
                  <button type="button" className={styles.promoRemoveBtn} onClick={cart.removePromoCode}>
                    Сбросить
                  </button>
                </div>
              ) : (
                <form className={styles.promoForm} onSubmit={handlePromoSubmit}>
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Промокод (SMASH20)"
                    className={styles.promoInput}
                  />
                  <button type="submit" className={styles.promoApplyBtn}>Apply</button>
                </form>
              )}
              {cart.promoError && <p className={styles.errorText}>{cart.promoError}</p>}
            </div>

            <div className={styles.summary}>
              <div className={styles.summaryRow}>
                <span>Сумма заказа</span>
                <span>₴{cart.subtotal}</span>
              </div>
              {cart.discountAmount > 0 && (
                <div className={`${styles.summaryRow} ${styles.discountRow}`}>
                  <span>Скидка ({cart.promoCode})</span>
                  <span>−₴{cart.discountAmount}</span>
                </div>
              )}
              <div className={styles.summaryRow}>
                <span>Доставка</span>
                <span className={styles.freeTag}>Free</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Итого к оплате</span>
                <span>₴{cart.total}</span>
              </div>
            </div>

            <form className={styles.checkoutForm} onSubmit={handleOrderSubmit}>
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Ваше имя</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Client"
                  className={styles.input}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>Адрес доставки *</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="ул. Сумская, 45, кв. 12"
                  className={styles.input}
                />
                {formError && <p className={styles.errorText}>{formError}</p>}
              </div>

              <button type="submit" className={styles.checkoutBtn}>
                Оформить заказ • ₴{cart.total}
              </button>
            </form>
          </div>
        )}
      </aside>
    </>
  );
}

export default CartDrawer;
