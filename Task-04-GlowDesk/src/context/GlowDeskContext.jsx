import { useCallback, useEffect, useMemo, useState } from 'react';
import { GlowDeskContext } from './glowDeskContextObj';
import {
  INITIAL_CUSTOMERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
} from '../data/seedData';
import { getStockStatus } from '../utils/formatters';

const STORAGE_KEY = 'glowdesk_dashboard_state_v1';

function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function GlowDeskProvider({ children }) {
  const saved = useMemo(() => loadPersistedState(), []);

  const [products, setProducts] = useState(() => saved?.products || INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(() => saved?.orders || INITIAL_ORDERS);
  const [customers] = useState(() => saved?.customers || INITIAL_CUSTOMERS);
  const [notifications, setNotifications] = useState(
    () => saved?.notifications || INITIAL_NOTIFICATIONS
  );
  const [settings, setSettings] = useState(() => saved?.settings || INITIAL_SETTINGS);
  const [toasts, setToasts] = useState([]);

  // Persist changes to localStorage whenever core slices update
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          products,
          orders,
          customers,
          notifications,
          settings,
        })
      );
    } catch {
      // Ignore quota or storage errors in restricted environments
    }
  }, [products, orders, customers, notifications, settings]);

  const dismissToast = useCallback((toastId) => {
    setToasts((prev) => prev.filter((item) => item.id !== toastId));
  }, []);

  const pushToast = useCallback(
    (message, variant = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, variant }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const pushNotification = useCallback((notif) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        time: 'Just now',
        read: false,
        ...notif,
      },
      ...prev,
    ]);
  }, []);

  const lowStockThreshold = Number(settings?.store?.lowStockThreshold) || 15;

  // Derived products enriched with dynamic stock status based on threshold
  const enrichedProducts = useMemo(
    () =>
      products.map((product) => ({
        ...product,
        lowStockThreshold,
        status: getStockStatus(product.stock, lowStockThreshold),
      })),
    [products, lowStockThreshold]
  );

  // Derive customer order count, non-cancelled spending, and latest purchase from orders
  const enrichedCustomers = useMemo(
    () =>
      customers.map((customer) => {
        const clientOrders = orders.filter((o) => o.customerId === customer.id);
        const totalOrders = clientOrders.length;
        const totalSpending = clientOrders
          .filter((o) => o.status !== 'Cancelled')
          .reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
        const latestDate = clientOrders.reduce(
          (latest, o) => (o.date > latest ? o.date : latest),
          ''
        );
        return {
          ...customer,
          totalOrders,
          totalSpending,
          lastPurchase: latestDate || customer.lastPurchase,
        };
      }),
    [customers, orders]
  );

  const addProduct = useCallback(
    (payload) => {
      const today = new Date().toISOString().slice(0, 10);
      const skuPrefix = payload.category.slice(0, 2).toUpperCase();
      const newProduct = {
        id: `prod-${Date.now()}`,
        sku: `GD-${skuPrefix}-${Math.floor(1000 + Math.random() * 9000)}`,
        soldCount: 0,
        revenue: 0,
        lowStockThreshold,
        updatedAt: today,
        ...payload,
        price: Number(payload.price),
        stock: Number(payload.stock),
      };
      setProducts((prev) => [newProduct, ...prev]);
      pushNotification({
        type: 'info',
        title: `New product added: ${newProduct.name}`,
        message: `${newProduct.category} catalog item added with ${newProduct.stock} units.`,
        route: '/products',
      });
      pushToast(`"${newProduct.name}" added to catalog.`);
      return newProduct;
    },
    [lowStockThreshold, pushNotification, pushToast]
  );

  const updateProduct = useCallback(
    (id, updates) => {
      const today = new Date().toISOString().slice(0, 10);
      setProducts((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                ...updates,
                price: updates.price !== undefined ? Number(updates.price) : item.price,
                stock: updates.stock !== undefined ? Number(updates.stock) : item.stock,
                updatedAt: today,
              }
            : item
        )
      );
      pushToast('Product details updated successfully.');
    },
    [pushToast]
  );

  const deleteProduct = useCallback(
    (id) => {
      const target = products.find((p) => p.id === id);
      setProducts((prev) => prev.filter((item) => item.id !== id));
      pushToast(
        target ? `"${target.name}" removed from catalog.` : 'Product removed from catalog.',
        'info'
      );
    },
    [products, pushToast]
  );

  const updateStock = useCallback(
    (id, nextStock) => {
      const qty = Math.max(0, Math.round(Number(nextStock) || 0));
      const today = new Date().toISOString().slice(0, 10);
      const target = products.find((p) => p.id === id);

      setProducts((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                stock: qty,
                updatedAt: today,
              }
            : item
        )
      );

      if (target) {
        const nextStatus = getStockStatus(qty, lowStockThreshold);
        if (nextStatus === 'Out of Stock') {
          pushNotification({
            type: 'error',
            title: `Out of stock: ${target.name}`,
            message: `Inventory updated to 0 units for ${target.sku}.`,
            route: '/inventory',
          });
        } else if (nextStatus === 'Low Stock') {
          pushNotification({
            type: 'warning',
            title: `Low stock alert: ${target.name}`,
            message: `Remaining inventory is ${qty} units.`,
            route: '/inventory',
          });
        }
        pushToast(`Stock for "${target.name}" updated to ${qty} units.`);
      }
    },
    [lowStockThreshold, products, pushNotification, pushToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, nextStatus) => {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: nextStatus,
                paymentStatus: nextStatus === 'Cancelled' ? 'Refunded' : 'Paid',
              }
            : order
        )
      );
      pushNotification({
        type: 'order',
        title: `Order ${orderId} marked ${nextStatus}`,
        message: `Order fulfillment status updated by ${settings.profile.name}.`,
        route: '/orders',
      });
      pushToast(`Order ${orderId} updated to ${nextStatus}.`);
    },
    [pushNotification, pushToast, settings.profile.name]
  );

  const updateSettings = useCallback(
    (section, values) => {
      setSettings((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          ...values,
        },
      }));
      pushToast('Settings saved and applied.');
    },
    [pushToast]
  );

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    pushToast('All notifications marked as read.', 'info');
  }, [pushToast]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const value = {
    products: enrichedProducts,
    orders,
    customers: enrichedCustomers,
    notifications,
    unreadCount,
    settings,
    toasts,
    pushToast,
    dismissToast,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    updateOrderStatus,
    updateSettings,
    markNotificationRead,
    markAllNotificationsRead,
  };

  return <GlowDeskContext.Provider value={value}>{children}</GlowDeskContext.Provider>;
}
