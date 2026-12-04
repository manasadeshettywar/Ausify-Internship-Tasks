import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Eye, MapPin, PackageCheck, Search, ShoppingBag, Truck } from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';
import { ORDER_STATUSES, REVENUE_SERIES_12M } from '../data/seedData';
import { FALLBACK_PRODUCT_IMAGE, formatDate, formatINR, formatNumber } from '../utils/formatters';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useGlowDesk();

  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  const summary = useMemo(() => {
    return {
      total: orders.length,
      processing: orders.filter((o) => o.status === 'Processing').length,
      shipped: orders.filter((o) => o.status === 'Shipped').length,
      delivered: orders.filter((o) => o.status === 'Delivered').length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      const matchesDate = !dateFilter || order.date === dateFilter;
      const matchesSearch =
        !q ||
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.productName.toLowerCase().includes(q);
      return matchesStatus && matchesDate && matchesSearch;
    });
  }, [dateFilter, orders, searchQuery, statusFilter]);

  const decMonthlyOrders = REVENUE_SERIES_12M[REVENUE_SERIES_12M.length - 1]?.orders || 0;

  return (
    <div className="gd-page-stack">
      <div className="gd-page-header">
        <div>
          <h2 className="gd-page-title">Orders Management</h2>
          <p className="gd-page-subtitle">
            Manage {summary.total} active fulfillment queue orders (Nov–Dec 2026) · Dec monthly
            volume: {formatNumber(decMonthlyOrders)} orders.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <section className="gd-summary-strip" aria-label="Order summary">
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Fulfillment Queue</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.total}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              Dec total: {formatNumber(decMonthlyOrders)}
            </div>
          </div>
          <div className="gd-kpi-icon" aria-hidden="true">
            <ShoppingBag size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Processing</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.processing}</div>
          </div>
          <div
            className="gd-kpi-icon"
            style={{ background: 'var(--status-warning-bg)', color: 'var(--status-warning-text)' }}
          >
            <Clock size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Shipped</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.shipped}</div>
          </div>
          <div className="gd-kpi-icon">
            <Truck size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Delivered</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.delivered}</div>
          </div>
          <div
            className="gd-kpi-icon"
            style={{ background: 'var(--status-success-bg)', color: 'var(--status-success-text)' }}
          >
            <CheckCircle2 size={18} />
          </div>
        </div>
      </section>

      {/* Orders Table Card */}
      <section className="gd-card">
        <div className="gd-toolbar">
          <div className="gd-filter-pills" role="group" aria-label="Order status filter">
            {['All', ...ORDER_STATUSES].map((st) => (
              <button
                key={st}
                type="button"
                className={`gd-pill-btn ${statusFilter === st ? 'active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="gd-toolbar-controls">
            <div className="gd-search-field">
              <Search size={16} className="gd-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="gd-input"
                placeholder="Search ID, customer, product..."
                aria-label="Search orders"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <input
                type="date"
                className="gd-input"
                style={{ width: 'auto' }}
                aria-label="Filter by order date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
              {dateFilter && (
                <button
                  type="button"
                  className="gd-btn gd-btn-ghost gd-btn-sm"
                  onClick={() => setDateFilter('')}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="gd-empty-state">
            <div className="gd-empty-icon">
              <PackageCheck size={22} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>No orders found</h3>
            <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>
              No orders match your current search or filter criteria.
            </p>
            <button
              type="button"
              className="gd-btn gd-btn-secondary gd-btn-sm"
              onClick={() => {
                setStatusFilter('All');
                setDateFilter('');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className="gd-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Orders management table"
          >
            <table className="gd-table gd-table-wide">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Order Date</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Order Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="gd-col-nowrap" style={{ fontWeight: 700, color: 'var(--bg-sidebar)' }}>
                      {order.id}
                    </td>
                    <td style={{ minWidth: 175 }}>
                      <div className="gd-cell-title">{order.customerName}</div>
                      <div className="gd-cell-sub">{order.customerEmail}</div>
                    </td>
                    <td>
                      <div className="gd-product-cell" style={{ minWidth: 210 }}>
                        <img
                          src={order.productImage || FALLBACK_PRODUCT_IMAGE}
                          alt={order.productName}
                          className="gd-thumb"
                          style={{ width: 38, height: 38 }}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div className="gd-cell-title" style={{ fontSize: '0.83rem' }}>
                            {order.productName}
                          </div>
                          <div className="gd-cell-sub">Qty: {order.quantity}</div>
                        </div>
                      </div>
                    </td>
                    <td className="gd-col-nowrap" style={{ color: 'var(--text-secondary)' }}>
                      {formatDate(order.date)}
                    </td>
                    <td className="tabular-nums gd-col-nowrap" style={{ fontWeight: 600 }}>
                      {formatINR(order.amount)}
                    </td>
                    <td className="gd-col-nowrap">
                      <StatusBadge status={order.paymentStatus} />
                    </td>
                    <td className="gd-col-nowrap">
                      <select
                        className="gd-select"
                        aria-label={`Update status for order ${order.id}`}
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        style={{
                          minHeight: 32,
                          padding: '0.2rem 0.55rem',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          width: 'auto',
                          minWidth: 122,
                        }}
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="gd-col-actions">
                      <button
                        type="button"
                        className="gd-btn gd-btn-secondary gd-btn-sm"
                        onClick={() => setSelectedOrderId(order.id)}
                      >
                        <Eye size={14} />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Order Details Modal */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrderId(null)}
        title={selectedOrder ? `Order ${selectedOrder.id}` : 'Order Details'}
        subtitle={
          selectedOrder
            ? `Placed on ${formatDate(selectedOrder.date)} by ${selectedOrder.customerName}`
            : ''
        }
        footer={
          <button
            type="button"
            className="gd-btn gd-btn-primary"
            onClick={() => setSelectedOrderId(null)}
          >
            Done
          </button>
        }
      >
        {selectedOrder && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                padding: '0.85rem 1rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-subtle)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  Current Order Status
                </div>
                <div style={{ marginTop: 4 }}>
                  <StatusBadge status={selectedOrder.status} />
                </div>
              </div>
              <div>
                <label
                  htmlFor="modal-order-status"
                  style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)' }}
                >
                  Change Stage
                </label>
                <select
                  id="modal-order-status"
                  className="gd-select"
                  style={{ minHeight: 34, marginTop: 4, minWidth: 145 }}
                  value={selectedOrder.status}
                  onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '0.85rem',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <img
                src={selectedOrder.productImage || FALLBACK_PRODUCT_IMAGE}
                alt={selectedOrder.productName}
                className="gd-thumb gd-thumb-lg"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{selectedOrder.productName}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                  Quantity: {selectedOrder.quantity} · Payment: {selectedOrder.paymentStatus}
                </div>
              </div>
              <div
                className="tabular-nums"
                style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--bg-sidebar)' }}
              >
                {formatINR(selectedOrder.amount)}
              </div>
            </div>

            <div
              style={{
                padding: '0.9rem 1rem',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  marginBottom: 6,
                }}
              >
                <MapPin size={15} style={{ color: 'var(--accent-rose)' }} />
                Shipping &amp; Client Information
              </div>
              <div style={{ fontSize: '0.85rem' }}>{selectedOrder.customerName}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {selectedOrder.customerEmail}
              </div>
              <div style={{ fontSize: '0.82rem', marginTop: 6 }}>{selectedOrder.shippingAddress}</div>
              {selectedOrder.notes && (
                <div
                  style={{
                    marginTop: 8,
                    padding: '0.5rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--accent-blush-soft)',
                    fontSize: '0.78rem',
                    color: 'var(--bg-sidebar)',
                  }}
                >
                  Note: {selectedOrder.notes}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
