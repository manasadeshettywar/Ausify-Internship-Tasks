import { useState } from 'react';
import {
  Bell,
  Boxes,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Store,
  User,
  Users,
} from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';
import { downloadCsv } from '../utils/exportCsv';
import Modal from '../components/Modal';

export default function SettingsPage() {
  const { products, orders, customers, settings, updateSettings, pushToast } = useGlowDesk();

  const [profileForm, setProfileForm] = useState(settings.profile);
  const [storeForm, setStoreForm] = useState(settings.store);
  const [brandForm, setBrandForm] = useState(settings.brand);
  const [notifForm, setNotifForm] = useState(settings.notifications);
  const [securityForm, setSecurityForm] = useState(settings.security);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState(false);

  const [profileErrors, setProfileErrors] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});
  const [savedBanner, setSavedBanner] = useState('');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const getDateStamp = () => new Date().toISOString().slice(0, 10);

  const exportProductsCsv = () => {
    downloadCsv(
      `glowdesk-products-${getDateStamp()}.csv`,
      [
        { key: 'sku', label: 'SKU' },
        { key: 'name', label: 'Product Name' },
        { key: 'category', label: 'Category' },
        { key: 'price', label: 'Price (INR)' },
        { key: 'stock', label: 'Available Stock' },
        { key: 'status', label: 'Stock Status' },
        { key: 'soldCount', label: 'Units Sold' },
        { key: 'revenue', label: 'Revenue (INR)' },
        { key: 'updatedAt', label: 'Last Updated' },
      ],
      products
    );
    pushToast(`Exported ${products.length} products to CSV.`);
  };

  const exportOrdersCsv = () => {
    downloadCsv(
      `glowdesk-orders-${getDateStamp()}.csv`,
      [
        { key: 'id', label: 'Order ID' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'customerEmail', label: 'Customer Email' },
        { key: 'productName', label: 'Product' },
        { key: 'quantity', label: 'Quantity' },
        { key: 'date', label: 'Order Date' },
        { key: 'amount', label: 'Amount (INR)' },
        { key: 'paymentStatus', label: 'Payment Status' },
        { key: 'status', label: 'Order Status' },
        { key: 'shippingAddress', label: 'Shipping Address' },
      ],
      orders
    );
    pushToast(`Exported ${orders.length} orders to CSV.`);
  };

  const exportCustomersCsv = () => {
    downloadCsv(
      `glowdesk-customers-${getDateStamp()}.csv`,
      [
        { key: 'id', label: 'Customer ID' },
        { key: 'name', label: 'Customer Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'location', label: 'Location' },
        { key: 'segment', label: 'Segment' },
        { key: 'status', label: 'Status' },
        { key: 'totalOrders', label: 'Total Orders' },
        { key: 'totalSpending', label: 'Total Spending (INR)' },
        { key: 'lastPurchase', label: 'Last Purchase' },
      ],
      customers
    );
    pushToast(`Exported ${customers.length} customers to CSV.`);
  };

  const exportAllCsv = () => {
    exportProductsCsv();
    exportOrdersCsv();
    exportCustomersCsv();
    setExportModalOpen(false);
    showSavedFeedback('Store CSV exports');
  };

  const showSavedFeedback = (sectionLabel) => {
    setSavedBanner(`${sectionLabel} saved successfully.`);
    window.setTimeout(() => setSavedBanner(''), 3500);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const errs = {};
    if (!profileForm.name.trim()) errs.name = 'Admin name is required.';
    if (!profileForm.email.trim() || !profileForm.email.includes('@')) {
      errs.email = 'Enter a valid email address.';
    }
    if (!profileForm.role.trim()) errs.role = 'Admin role is required.';
    setProfileErrors(errs);
    if (Object.keys(errs).length > 0) return;

    updateSettings('profile', profileForm);
    showSavedFeedback('Admin profile');
  };

  const handleSaveStore = (e) => {
    e.preventDefault();
    updateSettings('store', {
      ...storeForm,
      lowStockThreshold: Math.max(1, Number(storeForm.lowStockThreshold) || 15),
    });
    showSavedFeedback('Store configuration');
  };

  const handleSaveBrand = (e) => {
    e.preventDefault();
    updateSettings('brand', brandForm);
    showSavedFeedback('Brand identity');
  };

  const handleToggleNotif = (key) => {
    const updated = { ...notifForm, [key]: !notifForm[key] };
    setNotifForm(updated);
    updateSettings('notifications', updated);
    showSavedFeedback('Notification preferences');
  };

  const handleSaveSecurity = (e) => {
    e.preventDefault();
    const errs = {};
    if (
      passwordForm.currentPassword ||
      passwordForm.newPassword ||
      passwordForm.confirmPassword
    ) {
      if (!passwordForm.currentPassword) {
        errs.currentPassword = 'Enter your current password.';
      }
      if (passwordForm.newPassword.length < 8) {
        errs.newPassword = 'New password must be at least 8 characters.';
      }
      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        errs.confirmPassword = 'Passwords do not match.';
      }
    }
    setPasswordErrors(errs);
    if (Object.keys(errs).length > 0) {
      pushToast('Please check the highlighted security fields.', 'error');
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const nextSec = {
      ...securityForm,
      lastPasswordChange: passwordForm.newPassword ? today : securityForm.lastPasswordChange,
    };
    setSecurityForm(nextSec);
    updateSettings('security', nextSec);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    showSavedFeedback('Security & password settings');
  };

  return (
    <div className="gd-page-stack">
      <div className="gd-page-header">
        <div>
          <h2 className="gd-page-title">Workspace Settings</h2>
          <p className="gd-page-subtitle">
            Configure your admin profile, store operations, brand identity, alerts, and security.
          </p>
        </div>
        <button
          type="button"
          className="gd-btn gd-btn-secondary"
          onClick={() => setExportModalOpen(true)}
        >
          <Download size={15} />
          Export Store Data
        </button>
      </div>

      {savedBanner && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.85rem 1.1rem',
            borderRadius: 'var(--radius-md)',
            background: 'var(--status-success-bg)',
            border: '1px solid var(--status-success-border)',
            color: 'var(--status-success-text)',
            fontWeight: 600,
            fontSize: '0.875rem',
          }}
        >
          <CheckCircle2 size={18} />
          <span>{savedBanner}</span>
        </div>
      )}

      {/* 1. Admin Profile & 2. Store Information */}
      <div className="gd-two-col-grid">
        <section className="gd-card">
          <div className="gd-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div className="gd-kpi-icon">
                <User size={18} />
              </div>
              <div>
                <h3 className="gd-card-title">Admin Profile</h3>
                <p className="gd-card-subtitle">Displayed in your navigation bar &amp; welcome header</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} noValidate>
            <div className="gd-form-grid">
              <div className="gd-field gd-field-full">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                  <img
                    src={profileForm.avatar || '/images/olivia-avatar.jpg'}
                    alt={profileForm.name}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--accent-blush)',
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 600 }}>{profileForm.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {profileForm.role}
                    </div>
                  </div>
                </div>
              </div>

              <div className="gd-field">
                <label htmlFor="set-name" className="gd-label">
                  Full Name
                </label>
                <input
                  id="set-name"
                  type="text"
                  className="gd-input"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  aria-invalid={Boolean(profileErrors.name)}
                />
                {profileErrors.name && <span className="gd-error-msg">{profileErrors.name}</span>}
              </div>

              <div className="gd-field">
                <label htmlFor="set-role" className="gd-label">
                  Role Title
                </label>
                <input
                  id="set-role"
                  type="text"
                  className="gd-input"
                  value={profileForm.role}
                  onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                  aria-invalid={Boolean(profileErrors.role)}
                />
                {profileErrors.role && <span className="gd-error-msg">{profileErrors.role}</span>}
              </div>

              <div className="gd-field">
                <label htmlFor="set-email" className="gd-label">
                  Email Address
                </label>
                <input
                  id="set-email"
                  type="email"
                  className="gd-input"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  aria-invalid={Boolean(profileErrors.email)}
                />
                {profileErrors.email && <span className="gd-error-msg">{profileErrors.email}</span>}
              </div>

              <div className="gd-field">
                <label htmlFor="set-phone" className="gd-label">
                  Contact Phone
                </label>
                <input
                  id="set-phone"
                  type="tel"
                  className="gd-input"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                />
              </div>

              <div className="gd-field gd-field-full">
                <label htmlFor="set-bio" className="gd-label">
                  Role Bio
                </label>
                <textarea
                  id="set-bio"
                  className="gd-textarea"
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                />
              </div>
            </div>

            <div style={{ marginTop: '1.1rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="gd-btn gd-btn-primary">
                Save Profile
              </button>
            </div>
          </form>
        </section>

        <section className="gd-card">
          <div className="gd-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div className="gd-kpi-icon">
                <Store size={18} />
              </div>
              <div>
                <h3 className="gd-card-title">Store Information</h3>
                <p className="gd-card-subtitle">Operational defaults, warehouse, and stock alerts</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSaveStore}>
            <div className="gd-form-grid">
              <div className="gd-field gd-field-full">
                <label htmlFor="store-name" className="gd-label">
                  Store Name
                </label>
                <input
                  id="store-name"
                  type="text"
                  className="gd-input"
                  value={storeForm.storeName}
                  onChange={(e) => setStoreForm({ ...storeForm, storeName: e.target.value })}
                />
              </div>

              <div className="gd-field">
                <label htmlFor="store-currency" className="gd-label">
                  Display Currency
                </label>
                <select
                  id="store-currency"
                  className="gd-select"
                  value={storeForm.currency}
                  onChange={(e) => setStoreForm({ ...storeForm, currency: e.target.value })}
                >
                  <option value="INR (₹)">INR (₹)</option>
                  <option value="USD ($)">USD ($)</option>
                  <option value="EUR (€)">EUR (€)</option>
                </select>
              </div>

              <div className="gd-field">
                <label htmlFor="store-tax" className="gd-label">
                  Standard GST / Tax (%)
                </label>
                <input
                  id="store-tax"
                  type="number"
                  min="0"
                  max="30"
                  className="gd-input"
                  value={storeForm.taxRate}
                  onChange={(e) => setStoreForm({ ...storeForm, taxRate: e.target.value })}
                />
              </div>

              <div className="gd-field">
                <label htmlFor="store-support" className="gd-label">
                  Support Email
                </label>
                <input
                  id="store-support"
                  type="email"
                  className="gd-input"
                  value={storeForm.supportEmail}
                  onChange={(e) => setStoreForm({ ...storeForm, supportEmail: e.target.value })}
                />
              </div>

              <div className="gd-field">
                <label htmlFor="store-city" className="gd-label">
                  Primary Warehouse
                </label>
                <input
                  id="store-city"
                  type="text"
                  className="gd-input"
                  value={storeForm.warehouseCity}
                  onChange={(e) => setStoreForm({ ...storeForm, warehouseCity: e.target.value })}
                />
              </div>

              <div className="gd-field gd-field-full">
                <label htmlFor="store-threshold" className="gd-label">
                  Low Stock Threshold (units)
                </label>
                <input
                  id="store-threshold"
                  type="number"
                  min="1"
                  max="100"
                  className="gd-input"
                  value={storeForm.lowStockThreshold}
                  onChange={(e) =>
                    setStoreForm({ ...storeForm, lowStockThreshold: e.target.value })
                  }
                />
                <span className="gd-hint">
                  Products at or below this quantity automatically trigger Low Stock warnings across
                  Overview and Inventory.
                </span>
              </div>
            </div>

            <div style={{ marginTop: '1.1rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="gd-btn gd-btn-primary">
                Save Store Settings
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* 3. Brand Information & 4. Notification Preferences */}
      <div className="gd-two-col-grid">
        <section className="gd-card">
          <div className="gd-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div className="gd-kpi-icon">
                <Palette size={18} />
              </div>
              <div>
                <h3 className="gd-card-title">Brand Information</h3>
                <p className="gd-card-subtitle">Editorial identity and social channels</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSaveBrand}>
            <div className="gd-form-grid">
              <div className="gd-field">
                <label htmlFor="brand-name" className="gd-label">
                  Brand Name
                </label>
                <input
                  id="brand-name"
                  type="text"
                  className="gd-input"
                  value={brandForm.brandName}
                  onChange={(e) => setBrandForm({ ...brandForm, brandName: e.target.value })}
                />
              </div>

              <div className="gd-field">
                <label htmlFor="brand-ig" className="gd-label">
                  Instagram Handle
                </label>
                <input
                  id="brand-ig"
                  type="text"
                  className="gd-input"
                  value={brandForm.instagram}
                  onChange={(e) => setBrandForm({ ...brandForm, instagram: e.target.value })}
                />
              </div>

              <div className="gd-field gd-field-full">
                <label htmlFor="brand-tagline" className="gd-label">
                  Brand Tagline
                </label>
                <input
                  id="brand-tagline"
                  type="text"
                  className="gd-input"
                  value={brandForm.tagline}
                  onChange={(e) => setBrandForm({ ...brandForm, tagline: e.target.value })}
                />
              </div>

              <div className="gd-field gd-field-full">
                <label htmlFor="brand-url" className="gd-label">
                  Brand Website
                </label>
                <input
                  id="brand-url"
                  type="url"
                  className="gd-input"
                  value={brandForm.website}
                  onChange={(e) => setBrandForm({ ...brandForm, website: e.target.value })}
                />
              </div>

              <div className="gd-field gd-field-full">
                <span className="gd-label">Signature Palette</span>
                <div style={{ display: 'flex', gap: '0.6rem', marginTop: 4, flexWrap: 'wrap' }}>
                  {[
                    { name: 'Deep Burgundy', hex: '#542C3A' },
                    { name: 'Dusty Rose', hex: '#C78391' },
                    { name: 'Soft Blush', hex: '#F1DDE1' },
                    { name: 'Warm Ivory', hex: '#FAF7F4' },
                  ].map((swatch) => (
                    <div
                      key={swatch.hex}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.35rem 0.65rem',
                        borderRadius: 'var(--radius-pill)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.76rem',
                      }}
                    >
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: '50%',
                          background: swatch.hex,
                          border: '1px solid var(--border-strong)',
                        }}
                      />
                      <span>{swatch.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginTop: '1.1rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="gd-btn gd-btn-primary">
                Save Brand Info
              </button>
            </div>
          </form>
        </section>

        <section className="gd-card">
          <div className="gd-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div className="gd-kpi-icon">
                <Bell size={18} />
              </div>
              <div>
                <h3 className="gd-card-title">Notification Preferences</h3>
                <p className="gd-card-subtitle">Choose which operational events alert your team</p>
              </div>
            </div>
          </div>

          <div>
            {[
              {
                key: 'lowStockAlerts',
                label: 'Low Stock & Out-of-Stock Alerts',
                desc: 'Notify immediately when any SKU drops below the warehouse threshold.',
              },
              {
                key: 'newOrderAlerts',
                label: 'New Customer Order Alerts',
                desc: 'Highlight incoming orders in the top navigation notification drawer.',
              },
              {
                key: 'dailyDigest',
                label: 'Daily Morning Brand Brief',
                desc: 'Receive a summary of revenue, top-selling SKUs, and fulfillment queue.',
              },
              {
                key: 'vipCustomerAlerts',
                label: 'VIP Client Purchase Alerts',
                desc: 'Flag orders placed by VIP loyalty tier customers for concierge wrap.',
              },
              {
                key: 'weeklyAnalyticsReport',
                label: 'Weekly Category Growth Report',
                desc: 'Compile weekly Skincare, Makeup, Haircare, and Fragrance comparisons.',
              },
            ].map((item) => (
              <div key={item.key} className="gd-switch-row">
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{item.label}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </div>
                </div>
                <label className="gd-switch">
                  <input
                    type="checkbox"
                    checked={Boolean(notifForm[item.key])}
                    onChange={() => handleToggleNotif(item.key)}
                    aria-label={item.label}
                  />
                  <span className="gd-switch-track" />
                </label>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 5. Password & Security Settings */}
      <section className="gd-card">
        <div className="gd-card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div className="gd-kpi-icon">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h3 className="gd-card-title">Password &amp; Security Settings</h3>
              <p className="gd-card-subtitle">
                Manage session timeouts, two-factor protection, and admin credentials (last
                updated {securityForm.lastPasswordChange}).
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSaveSecurity} noValidate>
          <div className="gd-form-grid">
            <div className="gd-field">
              <label htmlFor="sec-timeout" className="gd-label">
                Idle Session Timeout
              </label>
              <select
                id="sec-timeout"
                className="gd-select"
                value={securityForm.sessionTimeout}
                onChange={(e) =>
                  setSecurityForm({ ...securityForm, sessionTimeout: e.target.value })
                }
              >
                <option value="15 minutes">15 minutes</option>
                <option value="30 minutes">30 minutes</option>
                <option value="60 minutes">60 minutes</option>
                <option value="4 hours">4 hours</option>
              </select>
            </div>

            <div className="gd-field" style={{ justifyContent: 'center' }}>
              <div className="gd-switch-row" style={{ borderBottom: 0, padding: 0 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                    Two-Factor Authentication (2FA)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Require authenticator verification for admin workspace changes.
                  </div>
                </div>
                <label className="gd-switch">
                  <input
                    type="checkbox"
                    checked={Boolean(securityForm.twoFactorEnabled)}
                    onChange={() =>
                      setSecurityForm({
                        ...securityForm,
                        twoFactorEnabled: !securityForm.twoFactorEnabled,
                      })
                    }
                    aria-label="Toggle two-factor authentication"
                  />
                  <span className="gd-switch-track" />
                </label>
              </div>
            </div>

            <div className="gd-field">
              <label htmlFor="sec-curr-pw" className="gd-label">
                Current Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="sec-curr-pw"
                  type={showPasswords ? 'text' : 'password'}
                  className="gd-input"
                  autoComplete="current-password"
                  placeholder="Enter current password"
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                  }
                  aria-invalid={Boolean(passwordErrors.currentPassword)}
                />
                <button
                  type="button"
                  aria-label={showPasswords ? 'Hide passwords' : 'Show passwords'}
                  onClick={() => setShowPasswords((v) => !v)}
                  style={{
                    position: 'absolute',
                    insetInlineEnd: 8,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    border: 0,
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {passwordErrors.currentPassword && (
                <span className="gd-error-msg">{passwordErrors.currentPassword}</span>
              )}
            </div>

            <div className="gd-field">
              <label htmlFor="sec-new-pw" className="gd-label">
                New Password
              </label>
              <input
                id="sec-new-pw"
                type={showPasswords ? 'text' : 'password'}
                className="gd-input"
                autoComplete="new-password"
                placeholder="Minimum 8 characters"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                }
                aria-invalid={Boolean(passwordErrors.newPassword)}
              />
              {passwordErrors.newPassword && (
                <span className="gd-error-msg">{passwordErrors.newPassword}</span>
              )}
            </div>

            <div className="gd-field">
              <label htmlFor="sec-conf-pw" className="gd-label">
                Confirm New Password
              </label>
              <input
                id="sec-conf-pw"
                type={showPasswords ? 'text' : 'password'}
                className="gd-input"
                autoComplete="new-password"
                placeholder="Re-enter new password"
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                }
                aria-invalid={Boolean(passwordErrors.confirmPassword)}
              />
              {passwordErrors.confirmPassword && (
                <span className="gd-error-msg">{passwordErrors.confirmPassword}</span>
              )}
            </div>
          </div>

          <div style={{ marginTop: '1.1rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="gd-btn gd-btn-primary">
              Update Security Settings
            </button>
          </div>
        </form>
      </section>

      {/* 6. Export Store Data */}
      <section className="gd-card">
        <div className="gd-card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div className="gd-kpi-icon">
              <FileSpreadsheet size={18} />
            </div>
            <div>
              <h3 className="gd-card-title">Export Store Data</h3>
              <p className="gd-card-subtitle">
                Download your current catalog, order records, and customer directory as CSV files.
              </p>
            </div>
          </div>
          <button type="button" className="gd-btn gd-btn-primary" onClick={exportAllCsv}>
            <Download size={15} />
            Export All CSVs
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.9rem',
          }}
        >
          {[
            {
              title: 'Products & Inventory',
              meta: `${products.length} SKUs · Pricing, stock & sales`,
              icon: Boxes,
              onExport: exportProductsCsv,
            },
            {
              title: 'Customer Orders',
              meta: `${orders.length} orders · Status, amounts & shipping`,
              icon: ShoppingBag,
              onExport: exportOrdersCsv,
            },
            {
              title: 'Customers Directory',
              meta: `${customers.length} clients · Segments & lifetime spend`,
              icon: Users,
              onExport: exportCustomersCsv,
            },
          ].map((dataset) => {
            const Icon = dataset.icon;
            return (
              <div
                key={dataset.title}
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.95rem 1rem',
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.8rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <div
                    className="gd-kpi-icon"
                    style={{ width: 34, height: 34, background: 'var(--bg-surface)' }}
                  >
                    <Icon size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{dataset.title}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      {dataset.meta}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="gd-btn gd-btn-secondary gd-btn-sm"
                  style={{ width: '100%' }}
                  onClick={dataset.onExport}
                >
                  <Download size={14} />
                  Download CSV
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <Modal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        title="Export Store Data"
        subtitle="Select a dataset to download as a spreadsheet-ready CSV file."
        size="sm"
        footer={
          <>
            <button
              type="button"
              className="gd-btn gd-btn-secondary"
              onClick={() => setExportModalOpen(false)}
            >
              Close
            </button>
            <button type="button" className="gd-btn gd-btn-primary" onClick={exportAllCsv}>
              <Download size={15} />
              Export All (3 CSVs)
            </button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <button
            type="button"
            className="gd-btn gd-btn-secondary"
            style={{ justifyContent: 'space-between', width: '100%' }}
            onClick={exportProductsCsv}
          >
            <span>Products Catalog ({products.length} SKUs)</span>
            <Download size={15} />
          </button>
          <button
            type="button"
            className="gd-btn gd-btn-secondary"
            style={{ justifyContent: 'space-between', width: '100%' }}
            onClick={exportOrdersCsv}
          >
            <span>Customer Orders ({orders.length} records)</span>
            <Download size={15} />
          </button>
          <button
            type="button"
            className="gd-btn gd-btn-secondary"
            style={{ justifyContent: 'space-between', width: '100%' }}
            onClick={exportCustomersCsv}
          >
            <span>Customers Directory ({customers.length} clients)</span>
            <Download size={15} />
          </button>
        </div>
      </Modal>
    </div>
  );
}
