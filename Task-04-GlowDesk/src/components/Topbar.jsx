import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';
import { formatINR } from '../utils/formatters';

const ROUTE_META = {
  '/': { title: 'Overview', crumb: 'Dashboard' },
  '/products': { title: 'Products Management', crumb: 'Catalog' },
  '/inventory': { title: 'Inventory Control', crumb: 'Stock & Warehousing' },
  '/orders': { title: 'Orders Management', crumb: 'Fulfillment' },
  '/customers': { title: 'Customers Directory', crumb: 'Clientele' },
  '/analytics': { title: 'Business Analytics', crumb: 'Insights' },
  '/settings': { title: 'Workspace Settings', crumb: 'Preferences' },
};

export default function Topbar({ onOpenMobileMenu }) {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    products,
    orders,
    customers,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    settings,
  } = useGlowDesk();

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  const meta = ROUTE_META[location.pathname] || ROUTE_META['/'];

  // Close popovers on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
        setSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matchedProducts = products
      .filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        kind: 'Product',
        label: p.name,
        meta: `${p.category} · ${formatINR(p.price)}`,
        route: '/products',
      }));

    const matchedOrders = orders
      .filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.productName.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((o) => ({
        id: o.id,
        kind: 'Order',
        label: `${o.id} — ${o.customerName}`,
        meta: `${o.status} · ${formatINR(o.amount)}`,
        route: '/orders',
      }));

    const matchedCustomers = customers
      .filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q))
      .slice(0, 2)
      .map((c) => ({
        id: c.id,
        kind: 'Customer',
        label: c.name,
        meta: `${c.segment} · ${c.totalOrders} orders`,
        route: '/customers',
      }));

    return [...matchedProducts, ...matchedOrders, ...matchedCustomers];
  }, [customers, orders, products, query]);

  return (
    <header className="gd-topbar">
      <div className="gd-topbar-left">
        <button
          type="button"
          className="gd-menu-btn"
          aria-label="Open navigation menu"
          onClick={onOpenMobileMenu}
        >
          <Menu size={20} />
        </button>

        <div className="gd-breadcrumb">
          <div className="gd-breadcrumb-trail">
            <span>{settings.brand.brandName}</span>
            <ChevronRight size={13} aria-hidden="true" />
            <span>{meta.crumb}</span>
          </div>
          <h1 className="gd-topbar-title">{meta.title}</h1>
        </div>
      </div>

      <div className="gd-topbar-right">
        {/* Global Quick Search */}
        <div className="gd-global-search-wrap" ref={searchRef}>
          <Search size={16} className="gd-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="gd-global-search-input"
            placeholder="Search products, orders, clients..."
            aria-label="Global workspace search"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchFocused(true);
            }}
          />
          {query && (
            <button
              type="button"
              className="gd-search-clear"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <X size={14} />
            </button>
          )}

          {searchFocused && query.trim().length > 0 && (
            <div className="gd-search-results" role="listbox" aria-label="Search results">
              {searchResults.length === 0 ? (
                <div
                  style={{
                    padding: '0.85rem',
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    textAlign: 'center',
                  }}
                >
                  No matches for &ldquo;{query}&rdquo;
                </div>
              ) : (
                searchResults.map((res) => (
                  <button
                    key={`${res.kind}-${res.id}`}
                    type="button"
                    className="gd-search-result-item"
                    onClick={() => {
                      navigate(res.route);
                      setSearchFocused(false);
                      setQuery('');
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.83rem',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {res.label}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                        {res.meta}
                      </div>
                    </div>
                    <span className="gd-badge gd-badge-neutral">{res.kind}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="gd-popover-anchor" ref={notifRef}>
          <button
            type="button"
            className="gd-topbar-icon-btn"
            aria-label={`Notifications (${unreadCount} unread)`}
            aria-expanded={notifOpen}
            onClick={() => {
              setNotifOpen((o) => !o);
              setProfileOpen(false);
            }}
          >
            <Bell size={18} />
            {unreadCount > 0 && <span className="gd-notif-dot">{unreadCount}</span>}
          </button>

          {notifOpen && (
            <div className="gd-popover-panel gd-notif-panel" aria-label="Notifications panel">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1rem',
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Notifications</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {unreadCount} unread alerts
                  </div>
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="gd-btn gd-btn-ghost gd-btn-sm"
                    onClick={markAllNotificationsRead}
                  >
                    <CheckCheck size={14} />
                    Mark all read
                  </button>
                )}
              </div>

              <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      markNotificationRead(n.id);
                      if (n.route) navigate(n.route);
                      setNotifOpen(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      border: 0,
                      borderBottom: '1px solid var(--border-color)',
                      padding: '0.8rem 1rem',
                      background: n.read ? 'var(--bg-surface)' : 'var(--accent-blush-soft)',
                      display: 'flex',
                      gap: '0.7rem',
                      alignItems: 'flex-start',
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        marginTop: 6,
                        flexShrink: 0,
                        background: n.read
                          ? 'transparent'
                          : n.type === 'error'
                            ? 'var(--status-error-text)'
                            : n.type === 'warning'
                              ? 'var(--status-warning-text)'
                              : 'var(--accent-rose)',
                      }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{n.title}</div>
                      <div
                        style={{
                          fontSize: '0.76rem',
                          color: 'var(--text-secondary)',
                          marginTop: 2,
                        }}
                      >
                        {n.message}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
                        {n.time}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="gd-popover-anchor" ref={profileRef}>
          <button
            type="button"
            className="gd-profile-trigger"
            aria-expanded={profileOpen}
            aria-label="Admin profile menu"
            onClick={() => {
              setProfileOpen((o) => !o);
              setNotifOpen(false);
            }}
          >
            <img
              src={settings.profile.avatar || '/images/olivia-avatar.jpg'}
              alt={settings.profile.name}
              className="gd-profile-avatar"
            />
            <div className="gd-profile-meta">
              <span className="gd-profile-name">{settings.profile.name}</span>
              <span className="gd-profile-role">{settings.profile.role}</span>
            </div>
            <ChevronDown size={15} style={{ color: 'var(--text-secondary)' }} />
          </button>

          {profileOpen && (
            <div className="gd-popover-panel gd-profile-menu" role="menu">
              <div
                style={{
                  padding: '0.6rem 0.75rem',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '0.35rem',
                }}
              >
                <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{settings.profile.name}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  {settings.profile.email}
                </div>
              </div>
              <button
                type="button"
                role="menuitem"
                className="gd-menu-item"
                onClick={() => {
                  navigate('/settings');
                  setProfileOpen(false);
                }}
              >
                <UserCheck size={16} />
                Admin Profile
              </button>
              <button
                type="button"
                role="menuitem"
                className="gd-menu-item"
                onClick={() => {
                  navigate('/products');
                  setProfileOpen(false);
                }}
              >
                <Package size={16} />
                Manage Catalog
              </button>
              <button
                type="button"
                role="menuitem"
                className="gd-menu-item"
                onClick={() => {
                  navigate('/orders');
                  setProfileOpen(false);
                }}
              >
                <ShoppingBag size={16} />
                Order Queue
              </button>
              <button
                type="button"
                role="menuitem"
                className="gd-menu-item"
                onClick={() => {
                  navigate('/settings');
                  setProfileOpen(false);
                }}
              >
                <Settings size={16} />
                Brand Preferences
              </button>
              <div
                style={{
                  borderTop: '1px solid var(--border-color)',
                  marginTop: '0.35rem',
                  paddingTop: '0.35rem',
                }}
              >
                <div
                  style={{
                    padding: '0.4rem 0.75rem',
                    fontSize: '0.72rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <Sparkles size={13} style={{ color: 'var(--accent-rose)' }} />
                  {settings.brand.tagline}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
