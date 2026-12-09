import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { StatusPill } from '../common/StatusPill';
import { DONATION_STATUSES } from '../../data/initialPlatformData';
import { USER_ROLES } from '../../data/platformBlueprint';
import { useSharePlate } from '../../hooks/useSharePlate';
import './Header.css';

export function Header() {
  const [openPath, setOpenPath] = useState(null);
  const { pathname } = useLocation();
  const { donations } = useSharePlate();
  const menuOpen = openPath === pathname;

  const availableCount = donations.filter(
    (item) => item.status === DONATION_STATUSES.AVAILABLE,
  ).length;

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="site-header__brand" aria-label="SharePlate Home">
          <BrandMark size={38} />
          <span className="site-header__wordmark">
            <span className="site-header__title">SharePlate</span>
            <span className="site-header__subtitle">Food Redistribution</span>
          </span>
        </NavLink>

        <nav className="site-header__nav" aria-label="Primary">
          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>

          <ul
            id="primary-navigation"
            className={`site-header__links ${menuOpen ? 'is-open' : ''}`}
          >
            <li>
              <NavLink to="/" end className="site-header__link">
                Overview
              </NavLink>
            </li>
            {USER_ROLES.map((role) => (
              <li key={role.id}>
                <NavLink to={role.route} className="site-header__link">
                  {role.shortLabel}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__meta">
          <NavLink to="/ngo" aria-label={`${availableCount} available surplus listings`}>
            <StatusPill tone={availableCount > 0 ? 'orange' : 'sage'}>
              {availableCount} Available
            </StatusPill>
          </NavLink>
        </div>
      </div>
    </header>
  );
}
