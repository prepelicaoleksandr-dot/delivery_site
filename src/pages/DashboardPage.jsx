import { useState, useMemo } from 'react';
import { Navigate, Link } from 'react-router-dom';
import AdminMenuManager from './AdminMenuManager/AdminMenuManager.jsx';
import styles from './DashboardPage.module.scss';

const STATUS_LABELS = {
  new: { text: 'Новый заказ', emoji: '🆕' },
  cooking: { text: 'Готовится на кухне', emoji: '👨‍🍳' },
  on_the_way: { text: 'Курьер в пути', emoji: '🛵' },
  delivered: { text: 'Доставлен', emoji: '✅' },
};

const STATUS_STEPS = ['new', 'cooking', 'on_the_way', 'delivered'];

function DashboardPage({ user, orders, onUpdateStatus, onLogout, menu }) {
  const [activeTab, setActiveTab] = useState('orders');

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const isAdmin = user.role === 'admin';
  const menuItems = menu?.menuItems || [];

  const visibleOrders = orders.filter((order) => {
    if (isAdmin) return true;
    if (user.role === 'courier') {
      return order.status === 'cooking' || order.status === 'on_the_way';
    }
    return order.customerEmail === user.email;
  });

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const totalOrders = orders.length;
    const avgCheck = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    const activeDishes = menuItems.filter((item) => item.isAvailable !== false).length;
    return { totalRevenue, totalOrders, avgCheck, activeDishes };
  }, [orders, menuItems]);

  return (
    <section className={styles.dashboard}>
      <div className="container">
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

        {isAdmin && (
          <>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statLabel}>Общая выручка</span>
                <strong className={styles.statValue}>₴{stats.totalRevenue}</strong>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statLabel}>Всего заказов</span>
                <strong className={styles.statValue}>{stats.totalOrders}</strong>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statLabel}>Средний чек</span>
                <strong className={styles.statValue}>₴{stats.avgCheck}</strong>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statLabel}>Блюд на витрине</span>
                <strong className={styles.statValue}>
                  {stats.activeDishes} / {menuItems.length}
                </strong>
              </div>
            </div>

            <div className={styles.tabsRow}>
              <button
                type="button"
                className={`${styles.tabBtn} ${activeTab === 'orders' ? styles.tabActive : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                📦 Заказы ({visibleOrders.length})
              </button>
              <button
                type="button"
                className={`${styles.tabBtn} ${activeTab === 'menu' ? styles.tabActive : ''}`}
                onClick={() => setActiveTab('menu')}
              >
                🍔 Управление меню ({menuItems.length})
              </button>
            </div>
          </>
        )}

        {(!isAdmin || activeTab === 'orders') ? (
          <>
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

                        {isAdmin && (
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
          </>
        ) : (
          <AdminMenuManager menu={menu} />
        )}
      </div>
    </section>
  );
}

export default DashboardPage;
