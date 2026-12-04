import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  IndianRupee,
  PackageCheck,
  Plus,
  ShoppingBag,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useGlowDesk } from '../context/useGlowDesk';
import { CATEGORIES, REVENUE_SERIES_12M } from '../data/seedData';
import {
  FALLBACK_PRODUCT_IMAGE,
  formatDate,
  formatFullDate,
  formatINR,
  formatNumber,
} from '../utils/formatters';
import StatusBadge from '../components/StatusBadge';
import ProductFormModal from '../components/ProductFormModal';

const CATEGORY_COLORS = {
  Skincare: '#542C3A',
  Makeup: '#C78391',
  Haircare: '#D9A7B2',
  Fragrance: '#9E6274',
};

function RevenueTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid var(--border-color)',
        borderRadius: 10,
        padding: '0.65rem 0.85rem',
        boxShadow: 'var(--shadow-elevated)',
        fontSize: '0.82rem',
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 4, color: 'var(--text-main)' }}>{label} 2026</div>
      <div style={{ color: 'var(--bg-sidebar)', fontWeight: 600 }}>
        Revenue: {formatINR(payload[0].value)}
      </div>
      {payload[0].payload?.orders && (
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: 2 }}>
          {formatNumber(payload[0].payload.orders)} orders fulfilled
        </div>
      )}
    </div>
  );
}

function pctDelta(current, previous) {
  if (!previous) return '+0.0%';
  const diff = ((current - previous) / previous) * 100;
  return `${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%`;
}

export default function OverviewPage() {
  const { products, orders, customers, settings, addProduct, updateStock } = useGlowDesk();
  const [period, setPeriod] = useState('6m');
  const [addModalOpen, setAddModalOpen] = useState(false);

  const firstName = settings.profile.name.split(' ')[0] || 'Olivia';
  const [todayLabel] = useState(() => formatFullDate());

  const revenueChartData = useMemo(() => {
    if (period === '3m') return REVENUE_SERIES_12M.slice(-3);
    if (period === '12m') return REVENUE_SERIES_12M;
    return REVENUE_SERIES_12M.slice(-6);
  }, [period]);

  const periodRangeLabel =
    period === '3m' ? 'Oct–Dec 2026' : period === '12m' ? 'Jan–Dec 2026' : 'Jul–Dec 2026';

  const periodRevenueTotal = useMemo(
    () => revenueChartData.reduce((sum, m) => sum + m.revenue, 0),
    [revenueChartData]
  );

  const categoryBreakdown = useMemo(() => {
    const totals = CATEGORIES.map((cat) => {
      const catRevenue = revenueChartData.reduce(
        (sum, month) => sum + (month.categories?.[cat] || 0),
        0
      );
      return { name: cat, value: catRevenue };
    });
    const grandTotal = totals.reduce((acc, item) => acc + item.value, 0) || 1;
    return totals.map((item) => ({
      ...item,
      percent: Math.round((item.value / grandTotal) * 100),
      color: CATEGORY_COLORS[item.name],
    }));
  }, [revenueChartData]);

  const recentOrders = useMemo(() => orders.slice(0, 6), [orders]);

  const topSellingProducts = useMemo(
    () => [...products].sort((a, b) => (b.revenue || 0) - (a.revenue || 0)).slice(0, 4),
    [products]
  );

  const lowStockItems = useMemo(
    () =>
      products
        .filter((p) => p.status !== 'In Stock')
        .sort((a, b) => a.stock - b.stock),
    [products]
  );

  const kpis = useMemo(() => {
    const dec = REVENUE_SERIES_12M[REVENUE_SERIES_12M.length - 1];
    const nov = REVENUE_SERIES_12M[REVENUE_SERIES_12M.length - 2];
    const decActiveCustomers = dec.newCustomers + dec.returningCustomers;
    const novActiveCustomers = nov.newCustomers + nov.returningCustomers;

    return [
      {
        label: 'Total Revenue (Dec)',
        value: formatINR(dec.revenue),
        delta: pctDelta(dec.revenue, nov.revenue),
        compare: 'vs. Nov 2026',
        progress: 84,
        icon: IndianRupee,
      },
      {
        label: 'Total Orders (Dec)',
        value: formatNumber(dec.orders),
        delta: pctDelta(dec.orders, nov.orders),
        compare: `${orders.length} active in queue`,
        progress: 76,
        icon: ShoppingBag,
      },
      {
        label: 'Products Sold (Dec)',
        value: formatNumber(dec.unitsSold),
        delta: pctDelta(dec.unitsSold, nov.unitsSold),
        compare: 'vs. Nov 2026',
        progress: 89,
        icon: PackageCheck,
      },
      {
        label: 'Active Customers (Dec)',
        value: formatNumber(decActiveCustomers),
        delta: pctDelta(decActiveCustomers, novActiveCustomers),
        compare: `${customers.length} CRM profiles`,
        progress: 79,
        icon: Users,
      },
    ];
  }, [customers.length, orders.length]);

  return (
    <div className="gd-page-stack">
      {/* Welcome Banner */}
      <section className="gd-welcome-banner" aria-label="Welcome summary">
        <div>
          <span className="gd-welcome-eyebrow">
            <Sparkles size={13} />
            Daily Atelier Brief
          </span>
          <h2 className="gd-page-title">Good morning, {firstName}!</h2>
          <p className="gd-page-subtitle">
            Here&apos;s what&apos;s happening with your beauty brand today.
          </p>
        </div>

        <div className="gd-header-actions">
          <div className="gd-date-pill">
            <Calendar size={15} style={{ color: 'var(--bg-sidebar)' }} />
            <span>{todayLabel}</span>
          </div>
          <button
            type="button"
            className="gd-btn gd-btn-primary"
            onClick={() => setAddModalOpen(true)}
          >
            <Plus size={16} />
            Add Product
          </button>
        </div>
      </section>

      {/* Four KPI Cards */}
      <section className="gd-kpi-grid" aria-label="Key Performance Indicators">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <article key={kpi.label} className="gd-kpi-card">
              <div className="gd-kpi-top">
                <span className="gd-kpi-label">{kpi.label}</span>
                <div className="gd-kpi-icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
              </div>
              <div className="gd-kpi-value tabular-nums">{kpi.value}</div>
              <div className="gd-kpi-footer">
                <span className="gd-kpi-delta">
                  <ArrowUpRight size={13} />
                  {kpi.delta}
                </span>
                <span className="gd-kpi-compare">{kpi.compare}</span>
              </div>
              <div className="gd-kpi-bar-track" aria-hidden="true">
                <div className="gd-kpi-bar-fill" style={{ width: `${kpi.progress}%` }} />
              </div>
            </article>
          );
        })}
      </section>

      {/* Charts Row: Revenue Overview + Sales by Category */}
      <section className="gd-charts-grid" aria-label="Revenue and category charts">
        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Revenue Overview</h3>
              <p className="gd-card-subtitle">Monthly gross sales across beauty collections</p>
            </div>
            <div className="gd-filter-pills" role="group" aria-label="Revenue time range">
              {[
                { id: '3m', label: '3M' },
                { id: '6m', label: '6M' },
                { id: '12m', label: '12M' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`gd-pill-btn ${period === opt.id ? 'active' : ''}`}
                  style={{ minHeight: 32, padding: '0.25rem 0.75rem', fontSize: '0.78rem' }}
                  onClick={() => setPeriod(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueChartData}
                margin={{ top: 8, right: 12, left: 4, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="glowRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C78391" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#C78391" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#EEE7E5" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#898087', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#898087', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  width={56}
                />
                <Tooltip content={<RevenueTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#542C3A"
                  strokeWidth={2.5}
                  fill="url(#glowRevenueGrad)"
                  activeDot={{ r: 5, fill: '#C78391', stroke: '#542C3A', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Sales by Category</h3>
              <p className="gd-card-subtitle">
                {periodRangeLabel} · {formatINR(periodRevenueTotal)}
              </p>
            </div>
          </div>

          <div style={{ width: '100%', height: 210 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={84}
                  paddingAngle={3}
                >
                  {categoryBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatINR(value)}
                  contentStyle={{
                    borderRadius: 10,
                    border: '1px solid #EEE7E5',
                    fontSize: '0.82rem',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', marginTop: 8 }}>
            {categoryBreakdown.map((cat) => (
              <div
                key={cat.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.45rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.8rem',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 500 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: cat.color,
                    }}
                  />
                  {cat.name}
                </span>
                <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--bg-sidebar)' }}>
                  {cat.percent}%
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Bottom Row: Recent Orders + Top Selling & Low Stock Alerts */}
      <section className="gd-overview-bottom-grid">
        {/* Recent Orders Table */}
        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Recent Orders</h3>
              <p className="gd-card-subtitle">Latest customer transactions and fulfillment status</p>
            </div>
            <Link to="/orders" className="gd-btn gd-btn-secondary gd-btn-sm">
              View All
              <ArrowRight size={14} />
            </Link>
          </div>

          <div
            className="gd-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Recent orders table"
          >
            <table className="gd-table gd-table-compact">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="gd-col-nowrap" style={{ fontWeight: 600, color: 'var(--bg-sidebar)' }}>
                      {order.id}
                    </td>
                    <td className="gd-col-nowrap">{order.customerName}</td>
                    <td style={{ minWidth: 170, maxWidth: 230 }}>
                      <div className="gd-cell-title" style={{ fontWeight: 500, fontSize: '0.84rem' }}>
                        {order.productName}
                      </div>
                    </td>
                    <td className="gd-col-nowrap" style={{ color: 'var(--text-secondary)' }}>
                      {formatDate(order.date)}
                    </td>
                    <td className="tabular-nums gd-col-nowrap" style={{ fontWeight: 600 }}>
                      {formatINR(order.amount)}
                    </td>
                    <td className="gd-col-nowrap">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Right Stack: Top-Selling Products + Low Stock Alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Top-Selling Products */}
          <article className="gd-card">
            <div className="gd-card-header">
              <div>
                <h3 className="gd-card-title">Top-Selling Products</h3>
                <p className="gd-card-subtitle">Best performers by gross revenue</p>
              </div>
              <Link to="/products" className="gd-btn gd-btn-ghost gd-btn-sm">
                Catalog
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {topSellingProducts.map((product) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  <img
                    src={product.image || FALLBACK_PRODUCT_IMAGE}
                    alt={product.name}
                    className="gd-thumb"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      className="gd-cell-title"
                      style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {product.name}
                    </div>
                    <div className="gd-cell-sub">
                      {product.category} · {formatNumber(product.soldCount)} sold
                    </div>
                  </div>
                  <div
                    className="tabular-nums"
                    style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--bg-sidebar)' }}
                  >
                    {formatINR(product.revenue)}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Low Stock Alerts */}
          <article className="gd-card">
            <div className="gd-card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <AlertTriangle size={18} style={{ color: 'var(--status-warning-text)' }} />
                <div>
                  <h3 className="gd-card-title">Low Stock Alerts</h3>
                  <p className="gd-card-subtitle">SKUs needing immediate replenishment</p>
                </div>
              </div>
              <Link to="/inventory" className="gd-btn gd-btn-ghost gd-btn-sm">
                Manage
              </Link>
            </div>

            {lowStockItems.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                All products are currently above your low-stock threshold.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {lowStockItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background:
                        item.stock === 0 ? 'var(--status-error-bg)' : 'var(--status-warning-bg)',
                      border: `1px solid ${
                        item.stock === 0
                          ? 'var(--status-error-border)'
                          : 'var(--status-warning-border)'
                      }`,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '0.84rem',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {item.stock === 0 ? 'Out of stock (0 left)' : `${item.stock} units remaining`}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="gd-btn gd-btn-secondary gd-btn-sm"
                      onClick={() => updateStock(item.id, item.stock + 25)}
                    >
                      +25 Restock
                    </button>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>

      <ProductFormModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={addProduct}
      />
    </div>
  );
}
