import { Link, NavLink } from 'react-router-dom';
import { Bell, Compass, Home, Sparkles, Ticket, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './TopNav.css';

export function TopNav({ onOpenNotifications }) {
  const { bookings, notifications } = useApp();
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="top-nav">
      <div className="top-nav-inner">
        <Link to="/" className="brand-mark">
          <span className="brand-icon" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span className="brand-text">
            Evently
            <span className="brand-tag">DEMO</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Desktop navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `desktop-nav-link ${isActive ? 'is-active' : ''}`}
          >
            <Home size={16} aria-hidden="true" />
            <span>Home</span>
          </NavLink>
          <NavLink
            to="/explore"
            className={({ isActive }) => `desktop-nav-link ${isActive ? 'is-active' : ''}`}
          >
            <Compass size={16} aria-hidden="true" />
            <span>Explore</span>
          </NavLink>
          <NavLink
            to="/bookings"
            className={({ isActive }) => `desktop-nav-link ${isActive ? 'is-active' : ''}`}
          >
            <Ticket size={16} aria-hidden="true" />
            <span>My Bookings</span>
            {bookings.length > 0 && (
              <span className="desktop-nav-pill">{bookings.length}</span>
            )}
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => `desktop-nav-link ${isActive ? 'is-active' : ''}`}
          >
            <User size={16} aria-hidden="true" />
            <span>Profile</span>
          </NavLink>
        </nav>

        <button
          type="button"
          className="notif-btn"
          onClick={onOpenNotifications}
          aria-label={
            unreadCount > 0
              ? `Notifications (${unreadCount} unread)`
              : 'Open notifications'
          }
        >
          <Bell size={19} aria-hidden="true" />
          {unreadCount > 0 && <span className="notif-dot" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
