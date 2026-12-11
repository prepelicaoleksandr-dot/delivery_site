import { useState, useEffect } from 'react';

const ORDERS_STORAGE_KEY = 'smash_dash_orders';

// Стартовые демо-заказы, чтобы таблица админа и курьера сразу ожила
const INITIAL_ORDERS = [
  {
    id: 'ORD-1042',
    customerName: 'Alex Client',
    customerEmail: 'client@smash.ua',
    address: 'ул. Сумская, 45, кв. 12',
    items: [
      { id: 'burger-1', title: 'Double Smash Burger', price: 199, quantity: 2 },
      { id: 'drink-1', title: 'Berry Ice Fizz', price: 79, quantity: 1 },
    ],
    total: 477,
    status: 'new', // new | cooking | on_the_way | delivered
    createdAt: '17:20',
  },
  {
    id: 'ORD-1041',
    customerName: 'Elena K.',
    customerEmail: 'elena@example.com',
    address: 'пр. Науки, 18',
    items: [
      { id: 'pizza-2', title: 'Pepperoni Feast Pizza', price: 219, quantity: 1 },
    ],
    total: 219,
    status: 'cooking',
    createdAt: '17:05',
  },
];

export function useOrders() {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  // Создание нового заказа (понадобится, когда подключим корзину)
  const addOrder = (newOrder) => {
    const order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'new',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ...newOrder,
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  };

  // Смена статуса заказа (для админа и курьера)
  const updateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
  };

  return {
    orders,
    addOrder,
    updateOrderStatus,
  };
}
