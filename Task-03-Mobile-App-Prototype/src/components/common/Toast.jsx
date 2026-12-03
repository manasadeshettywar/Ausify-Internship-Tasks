import { CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Toast.css';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      <div className={`toast-pill tone-${toast.tone}`}>
        {toast.tone === 'success' ? (
          <CheckCircle2 size={16} aria-hidden="true" />
        ) : (
          <Info size={16} aria-hidden="true" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
