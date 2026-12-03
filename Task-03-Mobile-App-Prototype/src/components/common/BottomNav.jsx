import { NavLink } from 'react-router-dom';
import { Compass, Home, Ticket, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './BottomNav.css';

export function BottomNav() {
  const { bookings } = useApp();

  const items = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/explore', label: 'Explore', icon: Compass },
    { to: '/bookings', label: 'Bookings', icon: Ticket, badge: bookings.length },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="bottom-nav" aria-label="Primary mobile navigation">
      <ul className="bottom-nav-list">
        {items.map(({ to, label, icon: Icon, end, badge }) => (
          <li key={to} className="bottom-nav-item">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `bottom-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              <span className="bottom-nav-icon-wrap">
                <Icon size={20} strokeWidth={2.1} aria-hidden="true" />
                {badge > 0 && (
                  <span className="bottom-nav-badge" aria-label={`${badge} bookings`}>
                    {badge > 9 ? '9+' : badge}
                  </span>
                )}
              </span>
              <span className="bottom-nav-label">{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
