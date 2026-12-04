import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/inventory', label: 'Inventory', icon: Boxes },
  { to: '/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const { settings, products } = useGlowDesk();

  const lowStockCount = products.filter((p) => p.status !== 'In Stock').length;

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      <div
        className={`gd-drawer-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside
        className={`gd-sidebar ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Primary Sidebar Navigation"
      >
        <div className="gd-sidebar-brand">
          <div className="gd-brand-mark" aria-hidden="true">
            <Sparkles size={20} strokeWidth={2.2} />
          </div>
          <div className="gd-brand-text">
            <span className="gd-brand-name">{settings.brand.brandName || 'GlowDesk'}</span>
            <span className="gd-brand-sub">Beauty Studio Admin</span>
          </div>
          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              style={{
                marginInlineStart: 'auto',
                background: 'rgba(255,255,255,0.1)',
                border: 0,
                color: '#fff',
                width: 34,
                height: 34,
                borderRadius: 8,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="gd-sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onCloseMobile}
                title={item.label}
                className={({ isActive }) => `gd-nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={19} strokeWidth={1.9} />
                <span className="gd-nav-label">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="gd-sidebar-footer">
          <div className="gd-sidebar-promo">
            <div className="gd-sidebar-promo-title">Stock Health</div>
            <p className="gd-sidebar-promo-copy">
              {lowStockCount > 0
                ? `${lowStockCount} SKUs require restock attention across your beauty lines.`
                : 'All beauty SKUs are well stocked for upcoming campaigns.'}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
