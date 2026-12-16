import { createContext, useContext, useEffect, useState } from 'react';

const OrdersContext = createContext(null);
const ORDERS_KEY = 'kr5-orders';

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const addOrder = (order) => {
    const newOrder = {
      id: 'ord-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'Новый',
      ...order,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const ordersByUser = (email) => orders.filter((o) => o.userEmail === email);

  return (
    <OrdersContext.Provider value={{ orders, addOrder, ordersByUser }}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);