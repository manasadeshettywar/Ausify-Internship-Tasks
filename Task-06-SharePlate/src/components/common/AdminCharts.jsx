import { FOOD_CATEGORIES } from '../../data/initialPlatformData';
import './AdminCharts.css';

export function AdminCharts({ donations }) {
  const total = donations.length || 1;

  const statusGroups = [
    {
      label: 'Available',
      count: donations.filter((d) => d.status === 'Available').length,
      color: 'var(--color-forest-800)',
    },
    {
      label: 'Accepted / In Transit',
      count: donations.filter((d) =>
        ['Accepted', 'Assigned', 'Picked Up'].includes(d.status),
      ).length,
      color: 'var(--color-orange-500)',
    },
    {
      label: 'Delivered',
      count: donations.filter((d) => d.status === 'Delivered').length,
      color: 'var(--color-sage-500)',
    },
    {
      label: 'Cancelled',
      count: donations.filter((d) => d.status === 'Cancelled').length,
      color: 'var(--color-sage-300)',
    },
  ];

  const categoryCounts = FOOD_CATEGORIES.map((category) => ({
    category,
    count: donations.filter((d) => d.category === category).length,
  }));

  const maxCategoryCount = Math.max(1, ...categoryCounts.map((item) => item.count));

  return (
    <div className="admin-charts">
      <section className="surface-panel" aria-labelledby="status-chart-title">
        <div className="surface-panel__header">
          <div>
            <h2 id="status-chart-title" className="surface-panel__title">
              Pipeline Distribution
            </h2>
            <p className="surface-panel__subtitle">
              Share of donation records across redistribution stages
            </p>
          </div>
          <span className="chart-total">{donations.length} Total</span>
        </div>

        <div className="stacked-bar" role="img" aria-label="Donation status breakdown bar">
          {statusGroups.map((group) => {
            const pct = (group.count / total) * 100;
            if (group.count === 0) return null;
            return (
              <div
                key={group.label}
                className="stacked-bar__segment"
                style={{
                  '--segment-width': `${pct}%`,
                  '--segment-color': group.color,
                }}
                title={`${group.label}: ${group.count}`}
              />
            );
          })}
        </div>

        <ul className="chart-legend">
          {statusGroups.map((group) => {
            const pct = Math.round((group.count / total) * 100);
            return (
              <li key={group.label} className="chart-legend__item">
                <span
                  className="chart-legend__dot"
                  style={{ '--segment-color': group.color }}
                  aria-hidden="true"
                />
                <span className="chart-legend__label">{group.label}</span>
                <span className="chart-legend__value">
                  {group.count} ({donations.length ? `${pct}%` : '0%'})
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="surface-panel" aria-labelledby="category-chart-title">
        <div className="surface-panel__header">
          <div>
            <h2 id="category-chart-title" className="surface-panel__title">
              Surplus by Food Category
            </h2>
            <p className="surface-panel__subtitle">
              Distribution of listings across food types
            </p>
          </div>
        </div>

        <ul className="bar-chart">
          {categoryCounts.map((item) => {
            const widthPct = Math.round((item.count / maxCategoryCount) * 100);
            return (
              <li key={item.category} className="bar-chart__row">
                <div className="bar-chart__meta">
                  <span className="bar-chart__label">{item.category}</span>
                  <span className="bar-chart__count">{item.count}</span>
                </div>
                <div className="bar-chart__track">
                  <div
                    className="bar-chart__fill"
                    style={{ '--bar-width': `${item.count > 0 ? Math.max(widthPct, 8) : 0}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
