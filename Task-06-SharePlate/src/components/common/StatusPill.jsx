import './StatusPill.css';

export function StatusPill({ children, tone = 'sage' }) {
  return <span className={`status-pill status-pill--${tone}`}>{children}</span>;
}
