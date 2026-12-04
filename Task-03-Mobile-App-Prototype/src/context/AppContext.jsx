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
    title: 'Welcome to Evently',
    message: 'Discover concerts, tech summits, cultural showcases, and food festivals in Hyderabad.',
    time: 'Just now',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Early Bird Passes Open',
    message: 'Deccan Pulse Synth & Lights Fest and Telangana AI & Builders Conclave tickets are live.',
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
  const [bookings, setBookings] = useState(() =>
    readStorage(STORAGE_KEYS.bookings, []).map((item) => ({
      ...item,
      status: item.status === 'Demo Confirmed' ? 'Confirmed' : item.status || 'Confirmed',
    }))
  );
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

  const createBooking = useCallback(
    ({ event, selectedTickets, attendeeName, attendeeEmail, subtotal, serviceFee, total }) => {
      const now = Date.now();
      const ticketSignature = selectedTickets.map((t) => `${t.id}:${t.quantity}`).join('|');
      const existingRecent = bookings.find((b) => {
        const bSig = (b.tickets || []).map((t) => `${t.id}:${t.quantity}`).join('|');
        const createdMs = new Date(b.createdAt).getTime();
        return (
          b.eventId === event.id &&
          b.attendeeEmail.toLowerCase() === attendeeEmail.toLowerCase() &&
          bSig === ticketSignature &&
          Number.isFinite(createdMs) &&
          now - createdMs < 10000
        );
      });

      if (existingRecent) {
        return existingRecent;
      }

      const bookingId = `bk-${now}`;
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
        tickets: selectedTickets,
        totalQuantity,
        attendeeName,
        attendeeEmail,
        subtotal,
        serviceFee,
        total,
        createdAt: new Date(now).toISOString(),
        status: 'Confirmed',
      };

      setBookings((prev) => [newBooking, ...prev]);
      setNotifications((prev) => [
        {
          id: `notif-${now}`,
          title: `Booking Confirmed: ${event.title}`,
          message: `${totalQuantity} ${totalQuantity === 1 ? 'ticket' : 'tickets'} confirmed under ${reference}.`,
          time: 'Just now',
          unread: true,
        },
        ...prev,
      ]);

      return newBooking;
    },
    [bookings]
  );

  const cancelBooking = useCallback(
    (bookingId) => {
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      showToast('Booking cancelled', 'info');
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

  const clearAccountData = useCallback(() => {
    setBookings([]);
    setSavedIds(['evt-1', 'evt-3']);
    setProfile(DEFAULT_PROFILE);
    setNotifications(DEFAULT_NOTIFICATIONS);
    showToast('Saved bookings and preferences cleared', 'info');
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
      createBooking,
      cancelBooking,
      updateProfile,
      markAllNotificationsRead,
      clearAccountData,
    }),
    [
      bookings,
      savedIds,
      profile,
      notifications,
      toast,
      showToast,
      toggleSaveEvent,
      createBooking,
      cancelBooking,
      updateProfile,
      markAllNotificationsRead,
      clearAccountData,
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
