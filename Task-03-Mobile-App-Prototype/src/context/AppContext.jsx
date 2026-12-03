import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { EVENTS, HYDERABAD_AREAS } from '../data/events';
import { generateBookingRef } from '../utils/formatters';

const STORAGE_KEYS = {
  bookings: 'evently_demo_bookings_v1',
  saved: 'evently_saved_events_v1',
  profile: 'evently_user_profile_v1',
  notifications: 'evently_notifications_v1',
};

const DEFAULT_PROFILE = {
  name: 'Aarav Mehta',
  email: 'aarav.mehta@example.com',
  city: 'All Hyderabad',
  notificationsEnabled: true,
  memberSince: '2026',
};

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Welcome to Evently Hyderabad Demo',
    message: 'Browse sample Hyderabad events, test ticket selection, and view demo passes.',
    time: 'Just now',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Sample Passes Ready',
    message: 'Deccan Pulse Fest & Telangana AI Conclave have demo ticket tiers open.',
    time: '2h ago',
    unread: true,
  },
];

const readStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [bookings, setBookings] = useState(() => readStorage(STORAGE_KEYS.bookings, []));
  const [savedIds, setSavedIds] = useState(() => readStorage(STORAGE_KEYS.saved, ['evt-1', 'evt-3']));
  const [profile, setProfile] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE);
    const validCity = HYDERABAD_AREAS.includes(stored.city) ? stored.city : 'All Hyderabad';
    return { ...DEFAULT_PROFILE, ...stored, city: validCity };
  });
  const [notifications, setNotifications] = useState(() =>
    readStorage(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS)
  );
  const [toast, setToast] = useState(null);

  useEffect(() => writeStorage(STORAGE_KEYS.bookings, bookings), [bookings]);
  useEffect(() => writeStorage(STORAGE_KEYS.saved, savedIds), [savedIds]);
  useEffect(() => writeStorage(STORAGE_KEYS.profile, profile), [profile]);
  useEffect(() => writeStorage(STORAGE_KEYS.notifications, notifications), [notifications]);

  const showToast = useCallback((message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleSaveEvent = useCallback(
    (eventId) => {
      setSavedIds((prev) => {
        const exists = prev.includes(eventId);
        const next = exists ? prev.filter((id) => id !== eventId) : [eventId, ...prev];
        showToast(exists ? 'Removed from saved events' : 'Saved to your wishlist', 'info');
        return next;
      });
    },
    [showToast]
  );

  const createDemoBooking = useCallback(
    ({ event, selectedTickets, attendeeName, attendeeEmail, subtotal, serviceFee, total }) => {
      const bookingId = `bk-${Date.now()}`;
      const reference = generateBookingRef();
      const totalQuantity = selectedTickets.reduce((sum, item) => sum + item.quantity, 0);

      const newBooking = {
        id: bookingId,
        reference,
        eventId: event.id,
        eventTitle: event.title,
        eventCategory: event.category,
        eventDate: event.date,
        eventTime: event.time,
        eventVenue: event.venue,
        eventArea: event.area,
        eventCity: event.city,
        eventImage: event.image,
        eventFallbackGradient: event.fallbackGradient,
        tickets: selectedTickets,
        totalQuantity,
        attendeeName,
        attendeeEmail,
        subtotal,
        serviceFee,
        total,
        createdAt: new Date().toISOString(),
        status: 'Demo Confirmed',
      };

      setBookings((prev) => [newBooking, ...prev]);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: `Demo Pass Ready: ${event.title}`,
          message: `${totalQuantity} ticket${totalQuantity > 1 ? 's' : ''} reserved under ${reference}.`,
          time: 'Just now',
          unread: true,
        },
        ...prev,
      ]);

      return newBooking;
    },
    []
  );

  const cancelBooking = useCallback(
    (bookingId) => {
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      showToast('Demo booking cancelled', 'info');
    },
    [showToast]
  );

  const updateProfile = useCallback(
    (patch) => {
      setProfile((prev) => ({ ...prev, ...patch }));
      showToast('Profile updated', 'success');
    },
    [showToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const resetDemoData = useCallback(() => {
    setBookings([]);
    setSavedIds(['evt-1', 'evt-3']);
    setProfile(DEFAULT_PROFILE);
    setNotifications(DEFAULT_NOTIFICATIONS);
    showToast('Demo data reset to defaults', 'info');
  }, [showToast]);

  const value = useMemo(
    () => ({
      events: EVENTS,
      bookings,
      savedIds,
      profile,
      notifications,
      toast,
      showToast,
      toggleSaveEvent,
      createDemoBooking,
      cancelBooking,
      updateProfile,
      markAllNotificationsRead,
      resetDemoData,
    }),
    [
      bookings,
      savedIds,
      profile,
      notifications,
      toast,
      showToast,
      toggleSaveEvent,
      createDemoBooking,
      cancelBooking,
      updateProfile,
      markAllNotificationsRead,
      resetDemoData,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
