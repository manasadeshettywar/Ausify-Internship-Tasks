import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';

export default function ToastContainer() {
  const { toasts, dismissToast } = useGlowDesk();

  if (toasts.length === 0) return null;

  return (
    <div className="gd-toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'error'
            ? AlertCircle
            : toast.variant === 'info'
              ? Info
              : CheckCircle2;

        const iconColor =
          toast.variant === 'error'
            ? 'var(--status-error-text)'
            : toast.variant === 'info'
              ? 'var(--accent-rose)'
              : 'var(--status-success-text)';

        return (
          <div key={toast.id} className={`gd-toast ${toast.variant}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Icon size={18} style={{ color: iconColor, flexShrink: 0 }} />
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              style={{
                border: 0,
                background: 'transparent',
                color: 'var(--text-secondary)',
                padding: 2,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
