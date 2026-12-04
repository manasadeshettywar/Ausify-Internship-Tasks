import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CalendarRange, Sparkles, TrendingUp } from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';
import { CATEGORIES, REVENUE_SERIES_12M } from '../data/seedData';
import { FALLBACK_PRODUCT_IMAGE, formatINR, formatNumber } from '../utils/formatters';

const CATEGORY_COLORS = {
  Skincare: '#542C3A',
  Makeup: '#C78391',
  Haircare: '#D9A7B2',
  Fragrance: '#9E6274',
};

export default function AnalyticsPage() {
  const { products } = useGlowDesk();
  const [range, setRange] = useState('6m');

  const seriesData = useMemo(() => {
    if (range === '3m') return REVENUE_SERIES_12M.slice(-3);
    if (range === '12m') return REVENUE_SERIES_12M;
    return REVENUE_SERIES_12M.slice(-6);
  }, [range]);

  const rangeLabel =
    range === '3m' ? 'Oct–Dec 2026' : range === '12m' ? 'Jan–Dec 2026' : 'Jul–Dec 2026';

  const metrics = useMemo(() => {
    const totalRevenue = seriesData.reduce((sum, d) => sum + d.revenue, 0);
    const totalOrders = seriesData.reduce((sum, d) => sum + d.orders, 0);
    const totalNewCustomers = seriesData.reduce((sum, d) => sum + d.newCustomers, 0);
    const latest = seriesData[seriesData.length - 1];
    const latestActive = latest ? latest.newCustomers + latest.returningCustomers : 0;
    const avgOrderValue = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;
    return { totalRevenue, totalOrders, totalNewCustomers, latestActive, avgOrderValue };
  }, [seriesData]);

  const categoryData = useMemo(() => {
    const totalUnitsPeriod = seriesData.reduce((s, m) => s + (m.unitsSold || 0), 0);
    return CATEGORIES.map((cat) => {
      const revenue = seriesData.reduce(
        (s, month) => s + (month.categories?.[cat] || 0),
        0
      );
      const share = metrics.totalRevenue ? revenue / metrics.totalRevenue : 0;
      const units = Math.round(totalUnitsPeriod * share);
      return {
        name: cat,
        revenue,
        units,
        percent: Math.round(share * 100),
        color: CATEGORY_COLORS[cat],
      };
    });
  }, [metrics.totalRevenue, seriesData]);

  const topProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
      .slice(0, 6)
      .map((p) => ({
        ...p,
        shortName: p.name.length > 22 ? `${p.name.slice(0, 22)}…` : p.name,
      }));
  }, [products]);

  return (
    <div className="gd-page-stack">
      <div className="gd-page-header">
        <div>
          <h2 className="gd-page-title">Beauty Business Analytics</h2>
          <p className="gd-page-subtitle">
            Track revenue velocity, order trends, category share, and customer acquisition.
          </p>
        </div>

        <div className="gd-header-actions">
          <div className="gd-date-pill">
            <CalendarRange size={15} style={{ color: 'var(--bg-sidebar)' }} />
            <span>Range:</span>
          </div>
          <div className="gd-filter-pills" role="group" aria-label="Analytics date range">
            {[
              { id: '3m', label: 'Last 3 Months' },
              { id: '6m', label: 'Last 6 Months' },
              { id: '12m', label: 'Last 12 Months' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`gd-pill-btn ${range === opt.id ? 'active' : ''}`}
                onClick={() => setRange(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Period Summary KPIs */}
      <section className="gd-summary-strip" aria-label="Selected period metrics">
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Period Revenue ({rangeLabel})</div>
            <div className="gd-mini-stat-value tabular-nums">{formatINR(metrics.totalRevenue)}</div>
          </div>
          <span className="gd-badge gd-badge-success">
            <TrendingUp size={12} /> On Target
          </span>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Period Orders ({rangeLabel})</div>
            <div className="gd-mini-stat-value tabular-nums">
              {formatNumber(metrics.totalOrders)}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              1,284 in Dec 2026
            </div>
          </div>
          <span className="gd-badge gd-badge-info">Fulfilled</span>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Avg. Order Value</div>
            <div className="gd-mini-stat-value tabular-nums">
              {formatINR(metrics.avgOrderValue)}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              Across {rangeLabel}
            </div>
          </div>
          <span className="gd-badge gd-badge-neutral">AOV</span>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">New Clients ({rangeLabel})</div>
            <div className="gd-mini-stat-value tabular-nums">
              {formatNumber(metrics.totalNewCustomers)}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              {formatNumber(metrics.latestActive)} active in Dec
            </div>
          </div>
          <span className="gd-badge gd-badge-success">Growing</span>
        </div>
      </section>

      {/* Revenue Performance & Orders Over Time */}
      <section className="gd-two-col-grid">
        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Revenue Performance vs. Target</h3>
              <p className="gd-card-subtitle">Monthly sales trends compared against forecast</p>
            </div>
          </div>
          <div style={{ width: '100%', height: 290 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={seriesData} margin={{ top: 10, right: 12, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="analyticsRevFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#542C3A" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#542C3A" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#EEE7E5" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#898087', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: '#898087', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  width={56}
                />
                <Tooltip
                  formatter={(value) => formatINR(value)}
                  contentStyle={{ borderRadius: 10, border: '1px solid #EEE7E5', fontSize: '0.82rem' }}
                />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Actual Revenue"
                  stroke="#542C3A"
                  strokeWidth={2.5}
                  fill="url(#analyticsRevFill)"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Monthly Target"
                  stroke="#C78391"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Orders Over Time</h3>
              <p className="gd-card-subtitle">Monthly order volume across all channels</p>
            </div>
          </div>
          <div style={{ width: '100%', height: 290 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seriesData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#EEE7E5" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#898087', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#898087', fontSize: 12 }} axisLine={false} tickLine={false} width={44} />
                <Tooltip
                  formatter={(value) => [`${formatNumber(value)} orders`, 'Orders']}
                  contentStyle={{ borderRadius: 10, border: '1px solid #EEE7E5', fontSize: '0.82rem' }}
                />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                <Bar
                  dataKey="orders"
                  name="Orders Placed"
                  fill="#C78391"
                  radius={[6, 6, 0, 0]}
                  barSize={26}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      {/* Customer Growth & Sales by Category */}
      <section className="gd-two-col-grid">
        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Customer Growth</h3>
              <p className="gd-card-subtitle">New buyers vs. returning repeat clients</p>
            </div>
          </div>
          <div style={{ width: '100%', height: 270 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={seriesData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#EEE7E5" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#898087', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#898087', fontSize: 12 }} axisLine={false} tickLine={false} width={44} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: '1px solid #EEE7E5', fontSize: '0.82rem' }}
                />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                <Line
                  type="monotone"
                  dataKey="returningCustomers"
                  name="Returning Customers"
                  stroke="#542C3A"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="newCustomers"
                  name="New Customers"
                  stroke="#C78391"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Sales by Category</h3>
              <p className="gd-card-subtitle">
                {rangeLabel} breakdown · {formatINR(metrics.totalRevenue)}
              </p>
            </div>
          </div>
          <div className="gd-analytics-cat-grid">
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="revenue"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatINR(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {categoryData.map((cat) => (
                <div
                  key={cat.name}
                  style={{
                    padding: '0.55rem 0.7rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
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
                    <span className="tabular-nums">{formatINR(cat.revenue)}</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {formatNumber(cat.units)} units sold
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Best-Selling Products & Product Performance Table */}
      <section className="gd-two-col-grid">
        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Best-Selling Products (Units)</h3>
              <p className="gd-card-subtitle">Top 6 beauty SKUs by unit velocity</p>
            </div>
          </div>
          <div style={{ width: '100%', height: 290 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topProducts}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid stroke="#EEE7E5" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#898087', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  width={145}
                  tick={{ fill: '#292326', fontSize: 11.5 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [`${formatNumber(value)} units`, 'Units Sold']}
                  contentStyle={{ borderRadius: 10, border: '1px solid #EEE7E5', fontSize: '0.82rem' }}
                />
                <Bar dataKey="soldCount" fill="#542C3A" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="gd-card">
          <div className="gd-card-header">
            <div>
              <h3 className="gd-card-title">Product Performance</h3>
              <p className="gd-card-subtitle">FY 2026 cumulative hero SKU sell-through</p>
            </div>
            <span className="gd-badge gd-badge-info">
              <Sparkles size={12} /> Top Performers
            </span>
          </div>

          <div
            className="gd-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Product performance table"
          >
            <table className="gd-table gd-table-compact">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Sold</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="gd-product-cell" style={{ minWidth: 180 }}>
                        <img
                          src={item.image || FALLBACK_PRODUCT_IMAGE}
                          alt={item.name}
                          className="gd-thumb"
                          style={{ width: 34, height: 34 }}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                          }}
                        />
                        <span className="gd-cell-title" style={{ fontSize: '0.82rem' }}>
                          {item.name}
                        </span>
                      </div>
                    </td>
                    <td className="gd-col-nowrap">
                      <span className="gd-badge gd-badge-neutral">{item.category}</span>
                    </td>
                    <td className="tabular-nums gd-col-nowrap">{formatNumber(item.soldCount)}</td>
                    <td
                      className="tabular-nums gd-col-nowrap"
                      style={{ fontWeight: 700, color: 'var(--bg-sidebar)' }}
                    >
                      {formatINR(item.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  );
}
