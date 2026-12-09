import './StatCard.css';

export function StatCard({ label, value, hint, icon: Icon, tone = 'forest' }) {
  return (
    <article className={`stat-card stat-card--${tone}`}>
      <div className="stat-card__top">
        <span className="stat-card__label">{label}</span>
        {Icon ? (
          <span className="stat-card__icon" aria-hidden="true">
            <Icon size={18} />
          </span>
        ) : null}
      </div>
      <p className="stat-card__value">{value}</p>
      {hint ? <p className="stat-card__hint">{hint}</p> : null}
    </article>
  );
}
