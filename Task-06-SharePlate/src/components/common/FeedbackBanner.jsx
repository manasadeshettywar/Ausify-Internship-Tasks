import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import './FeedbackBanner.css';

export function FeedbackBanner({ feedback, onDismiss }) {
  if (!feedback || !feedback.message) return null;

  const isError = feedback.type === 'error';

  return (
    <div
      className={`feedback-banner feedback-banner--${isError ? 'error' : 'success'}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      <span className="feedback-banner__icon" aria-hidden="true">
        {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
      </span>
      <p className="feedback-banner__message">{feedback.message}</p>
      {onDismiss ? (
        <button
          type="button"
          className="feedback-banner__close"
          onClick={onDismiss}
          aria-label="Dismiss message"
        >
          <X size={16} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
