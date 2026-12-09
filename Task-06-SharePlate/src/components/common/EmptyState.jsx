import './EmptyState.css';

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      {Icon ? (
        <span className="empty-state__icon" aria-hidden="true">
          <Icon size={24} />
        </span>
      ) : null}
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__description">{description}</p>
      {actionLabel && onAction ? (
        <button type="button" className="btn btn--secondary btn--sm" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
