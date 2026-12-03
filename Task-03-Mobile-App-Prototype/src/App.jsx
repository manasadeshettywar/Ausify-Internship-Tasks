import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { TopNav } from './components/common/TopNav';
import { BottomNav } from './components/common/BottomNav';
import { Toast } from './components/common/Toast';
import { NotificationsModal } from './components/common/NotificationsModal';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { TicketSelectionPage } from './pages/TicketSelectionPage';
import { BookingConfirmationPage } from './pages/BookingConfirmationPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { ProfilePage } from './pages/ProfilePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <TopNav onOpenNotifications={() => setNotifOpen(true)} />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />
          <Route path="/events/:id/tickets" element={<TicketSelectionPage />} />
          <Route path="/event/:id" element={<EventDetailsPage />} />
          <Route path="/event/:id/tickets" element={<TicketSelectionPage />} />
          <Route
            path="/booking-confirmation/:bookingId"
            element={<BookingConfirmationPage />}
          />
          <Route path="/bookings" element={<MyBookingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <BottomNav />
      <Toast />
      <NotificationsModal open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </BrowserRouter>
  );
}
