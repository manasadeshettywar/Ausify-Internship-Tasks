import { useMemo, useState } from 'react';
import { Eye, Mail, MapPin, Phone, Search, UserPlus, Users, UserCheck } from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';
import { REVENUE_SERIES_12M } from '../data/seedData';
import { formatDate, formatINR, formatNumber, getInitials } from '../utils/formatters';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';

export default function CustomersPage() {
  const { customers, orders } = useGlowDesk();

  const [segmentFilter, setSegmentFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === selectedCustomerId) || null,
    [customers, selectedCustomerId]
  );

  const summary = useMemo(() => {
    const total = customers.length;
    const newCount = customers.filter((c) => c.segment === 'New').length;
    const returningCount = customers.filter(
      (c) => c.segment === 'Returning' || c.segment === 'VIP'
    ).length;
    return { total, newCount, returningCount };
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customers.filter((c) => {
      const matchesSegment =
        segmentFilter === 'All' ||
        c.segment === segmentFilter ||
        c.status === segmentFilter;
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q);
      return matchesSegment && matchesSearch;
    });
  }, [customers, searchQuery, segmentFilter]);

  const customerOrders = useMemo(() => {
    if (!selectedCustomer) return [];
    return orders.filter((o) => o.customerId === selectedCustomer.id);
  }, [orders, selectedCustomer]);

  const decMonth = REVENUE_SERIES_12M[REVENUE_SERIES_12M.length - 1];
  const decActiveCustomers = decMonth ? decMonth.newCustomers + decMonth.returningCustomers : 0;

  return (
    <div className="gd-page-stack">
      <div className="gd-page-header">
        <div>
          <h2 className="gd-page-title">Customers Directory</h2>
          <p className="gd-page-subtitle">
            {summary.total} tracked CRM client profiles with order-derived spend ·{' '}
            {formatNumber(decActiveCustomers)} active customers in Dec 2026.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <section className="gd-summary-strip cols-3" aria-label="Customer summary">
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Tracked Profiles</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.total}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              {formatNumber(decActiveCustomers)} active in Dec 2026
            </div>
          </div>
          <div className="gd-kpi-icon" aria-hidden="true">
            <Users size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">New Customers</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.newCount}</div>
          </div>
          <div
            className="gd-kpi-icon"
            style={{ background: 'var(--status-warning-bg)', color: 'var(--status-warning-text)' }}
          >
            <UserPlus size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Returning &amp; VIP</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.returningCount}</div>
          </div>
          <div
            className="gd-kpi-icon"
            style={{ background: 'var(--status-success-bg)', color: 'var(--status-success-text)' }}
          >
            <UserCheck size={18} />
          </div>
        </div>
      </section>

      {/* Customers Table Card */}
      <section className="gd-card">
        <div className="gd-toolbar">
          <div className="gd-filter-pills" role="group" aria-label="Customer segment filter">
            {['All', 'VIP', 'Returning', 'New'].map((seg) => (
              <button
                key={seg}
                type="button"
                className={`gd-pill-btn ${segmentFilter === seg ? 'active' : ''}`}
                onClick={() => setSegmentFilter(seg)}
              >
                {seg}
              </button>
            ))}
          </div>

          <div className="gd-toolbar-controls">
            <div className="gd-search-field">
              <Search size={16} className="gd-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="gd-input"
                placeholder="Search name, email, city..."
                aria-label="Search customers"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {filteredCustomers.length === 0 ? (
          <div className="gd-empty-state">
            <div className="gd-empty-icon">
              <Users size={22} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>No customers found</h3>
            <p style={{ fontSize: '0.85rem' }}>Try clearing your segment or search filter.</p>
          </div>
        ) : (
          <div
            className="gd-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Customers directory table"
          >
            <table className="gd-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Orders</th>
                  <th>Net Spending</th>
                  <th>Last Purchase</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="gd-product-cell" style={{ minWidth: 185 }}>
                        <div className="gd-avatar-circle" aria-hidden="true">
                          {getInitials(customer.name)}
                        </div>
                        <div>
                          <div className="gd-cell-title">{customer.name}</div>
                          <div className="gd-cell-sub">{customer.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="gd-col-nowrap" style={{ color: 'var(--text-secondary)' }}>
                      {customer.email}
                    </td>
                    <td className="tabular-nums gd-col-nowrap" style={{ fontWeight: 600 }}>
                      {customer.totalOrders}
                    </td>
                    <td
                      className="tabular-nums gd-col-nowrap"
                      style={{ fontWeight: 700, color: 'var(--bg-sidebar)' }}
                    >
                      {formatINR(customer.totalSpending)}
                    </td>
                    <td className="gd-col-nowrap" style={{ color: 'var(--text-secondary)' }}>
                      {formatDate(customer.lastPurchase)}
                    </td>
                    <td className="gd-col-nowrap">
                      <StatusBadge status={customer.status} />
                    </td>
                    <td className="gd-col-actions">
                      <button
                        type="button"
                        className="gd-btn gd-btn-secondary gd-btn-sm"
                        onClick={() => setSelectedCustomerId(customer.id)}
                      >
                        <Eye size={14} />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Customer Detail & Purchase History Modal */}
      <Modal
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomerId(null)}
        title={selectedCustomer ? selectedCustomer.name : 'Customer Profile'}
        subtitle={
          selectedCustomer
            ? `Member since ${formatDate(selectedCustomer.joinedDate)} · ${selectedCustomer.segment} Segment`
            : ''
        }
        size="wide"
        footer={
          <button
            type="button"
            className="gd-btn gd-btn-primary"
            onClick={() => setSelectedCustomerId(null)}
          >
            Close
          </button>
        }
      >
        {selectedCustomer && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div
                  className="gd-avatar-circle"
                  style={{ width: 52, height: 52, fontSize: '1rem' }}
                >
                  {getInitials(selectedCustomer.name)}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '1rem' }}>
                      {selectedCustomer.name}
                    </span>
                    <StatusBadge status={selectedCustomer.status} />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      flexWrap: 'wrap',
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                      marginTop: 4,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Mail size={13} /> {selectedCustomer.email}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Phone size={13} /> {selectedCustomer.phone}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={13} /> {selectedCustomer.location}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    Lifetime Orders
                  </div>
                  <div className="tabular-nums" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    {selectedCustomer.totalOrders}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    Total Spend
                  </div>
                  <div
                    className="tabular-nums"
                    style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--bg-sidebar)' }}
                  >
                    {formatINR(selectedCustomer.totalSpending)}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.65rem' }}>
                Purchase History
              </h3>
              {customerOrders.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  No recent orders found for this customer.
                </p>
              ) : (
                <div
                  className="gd-table-wrap"
                  tabIndex={0}
                  role="region"
                  aria-label="Customer purchase history table"
                >
                  <table className="gd-table gd-table-compact">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Product</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customerOrders.map((ord) => (
                        <tr key={ord.id}>
                          <td className="gd-col-nowrap" style={{ fontWeight: 600, color: 'var(--bg-sidebar)' }}>
                            {ord.id}
                          </td>
                          <td>
                            {ord.productName} (×{ord.quantity})
                          </td>
                          <td className="gd-col-nowrap" style={{ color: 'var(--text-secondary)' }}>
                            {formatDate(ord.date)}
                          </td>
                          <td className="tabular-nums gd-col-nowrap" style={{ fontWeight: 600 }}>
                            {formatINR(ord.amount)}
                          </td>
                          <td className="gd-col-nowrap">
                            <StatusBadge status={ord.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
