import { Navigate, Link } from 'react-router-dom';
import styles from './DashboardPage.module.scss';

const STATUS_LABELS = {
  new: { text: 'Новый заказ', emoji: '🆕' },
  cooking: { text: 'Готовится на кухне', emoji: '👨‍🍳' },
  on_the_way: { text: 'Курьер в пути', emoji: '🛵' },
  delivered: { text: 'Доставлен', emoji: '✅' },
};

const STATUS_STEPS = ['new', 'cooking', 'on_the_way', 'delivered'];

function DashboardPage({ user, orders, onUpdateStatus, onLogout }) {
  // Защита маршрута: если не вошёл — возвращаем на главную
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Фильтруем заказы в зависимости от роли
  const visibleOrders = orders.filter((order) => {
    if (user.role === 'admin') return true;
    if (user.role === 'courier') {
      return order.status === 'cooking' || order.status === 'on_the_way';
    }
    return order.customerEmail === user.email;
  });

  return (
    <section className={styles.dashboard}>
      <div className="container">
        {/* Шапка кабинета */}
        <div className={styles.topBar}>
          <div>
            <span className={styles.roleBadge}>{user.role.toUpperCase()}</span>
            <h1 className={styles.title}>Привет, {user.name}!</h1>
            <p className={styles.subtitle}>{user.email}</p>
          </div>

          <div className={styles.actions}>
            <Link to="/" className={styles.backBtn}>
              ← На главную
            </Link>
            <button type="button" onClick={onLogout} className={styles.logoutBtn}>
              Выйти
            </button>
          </div>
        </div>

        {/* Список заказов */}
        <h2 className={styles.sectionTitle}>
          {user.role === 'customer' ? 'Мои заказы' : 'Управление заказами'} ({visibleOrders.length})
        </h2>

        {visibleOrders.length === 0 ? (
          <div className={styles.emptyCard}>
            <p>Активных заказов пока нет.</p>
          </div>
        ) : (
          <div className={styles.ordersGrid}>
            {visibleOrders.map((order) => {
              const statusInfo = STATUS_LABELS[order.status];
              const currentStepIndex = STATUS_STEPS.indexOf(order.status);

              return (
                <article key={order.id} className={styles.orderCard}>
                  <div className={styles.orderHeader}>
                    <div>
                      <span className={styles.orderId}>{order.id}</span>
                      <span className={styles.orderTime}> • {order.createdAt}</span>
                    </div>
                    <span className={`${styles.statusBadge} ${styles[order.status]}`}>
                      {statusInfo.emoji} {statusInfo.text}
                    </span>
                  </div>

                  <div className={styles.orderMeta}>
                    <p><strong>Клиент:</strong> {order.customerName}</p>
                    <p><strong>Адрес:</strong> {order.address}</p>
                  </div>

                  <ul className={styles.itemsList}>
                    {order.items.map((item) => (
                      <li key={item.id}>
                        <span>{item.title} × {item.quantity}</span>
                        <span>₴{item.price * item.quantity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.orderFooter}>
                    <span className={styles.totalPrice}>Итого: ₴{order.total}</span>

                    {/* Кнопки управления для Админа */}
                    {user.role === 'admin' && (
                      <div className={styles.statusControls}>
                        {order.status === 'new' && (
                          <button
                            type="button"
                            className={styles.actionBtn}
                            onClick={() => onUpdateStatus(order.id, 'cooking')}
                          >
                            👨‍🍳 На кухню
                          </button>
                        )}
                        {order.status === 'cooking' && (
                          <button
                            type="button"
                            className={styles.actionBtn}
                            onClick={() => onUpdateStatus(order.id, 'on_the_way')}
                          >
                            🛵 Передать курьеру
                          </button>
                        )}
                        {order.status === 'on_the_way' && (
                          <button
                            type="button"
                            className={`${styles.actionBtn} ${styles.successBtn}`}
                            onClick={() => onUpdateStatus(order.id, 'delivered')}
                          >
                            ✅ Завершить
                          </button>
                        )}
                      </div>
                    )}

                    {/* Кнопки управления для Курьера */}
                    {user.role === 'courier' && (
                      <div className={styles.statusControls}>
                        {order.status === 'cooking' && (
                          <button
                            type="button"
                            className={styles.actionBtn}
                            onClick={() => onUpdateStatus(order.id, 'on_the_way')}
                          >
                            🛵 Забрал, везу
                          </button>
                        )}
                        {order.status === 'on_the_way' && (
                          <button
                            type="button"
                            className={`${styles.actionBtn} ${styles.successBtn}`}
                            onClick={() => onUpdateStatus(order.id, 'delivered')}
                          >
                            ✅ Вручил клиенту
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Прогресс-бар для Клиента */}
                  {user.role === 'customer' && (
                    <div className={styles.tracker}>
                      {STATUS_STEPS.map((step, idx) => (
                        <div
                          key={step}
                          className={`${styles.trackerStep} ${
                            idx <= currentStepIndex ? styles.stepActive : ''
                          }`}
                        >
                          <span className={styles.stepDot} />
                          <span className={styles.stepLabel}>{STATUS_LABELS[step].text}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default DashboardPage;

