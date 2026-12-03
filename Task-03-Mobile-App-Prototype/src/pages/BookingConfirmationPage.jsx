import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Copy,
  Home,
  MapPin,
  Sparkles,
  Ticket,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatEventDate } from '../utils/formatters';
import './BookingConfirmationPage.css';

export function BookingConfirmationPage() {
  const { bookingId } = useParams();
  const { bookings, showToast } = useApp();

  const booking = bookings.find((b) => b.id === bookingId);

  if (!booking) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          <Ticket size={24} />
        </div>
        <h1>Demo pass not found</h1>
        <p className="empty-subtext">
          This reservation may have been cancelled or cleared from local storage.
        </p>
        <Link to="/bookings" className="btn btn-primary">
          Go to My Bookings
        </Link>
      </div>
    );
  }

  const { fullDate } = formatEventDate(booking.eventDate);

  const handleCopyRef = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(booking.reference);
      }
      showToast(`Copied reference ${booking.reference}`, 'success');
    } catch {
      showToast(`Booking reference: ${booking.reference}`, 'info');
    }
  };

  return (
    <div className="confirm-page">
      <div className="confirm-banner">
        <div className="confirm-check-ring" aria-hidden="true">
          <CheckCircle2 size={32} />
        </div>
        <span className="demo-pill">
          <Sparkles size={13} aria-hidden="true" />
          <span>Demo Reservation Confirmed</span>
        </span>
        <h1 className="confirm-title">Your Evently Pass is Ready!</h1>
        <p className="confirm-subtitle">
          This is an interactive UI/UX prototype confirmation saved locally on your device. No
          real ticket was purchased.
        </p>
      </div>

      <article className="ticket-pass-card">
        <div className="pass-header">
          <img
            src={booking.eventImage}
            alt={booking.eventTitle}
            className="pass-event-img"
          />
          <div className="pass-header-overlay" aria-hidden="true" />
          <div className="pass-header-content">
            <span className="featured-category-badge">{booking.eventCategory}</span>
            <h2>{booking.eventTitle}</h2>
          </div>
        </div>

        <div className="pass-body">
          <div className="pass-ref-row">
            <div>
              <span className="pass-label">Booking Reference</span>
              <p className="pass-ref-code">{booking.reference}</p>
            </div>
            <button type="button" className="copy-ref-btn" onClick={handleCopyRef}>
              <Copy size={15} aria-hidden="true" />
              <span>Copy</span>
            </button>
          </div>

          <div className="pass-details-grid">
            <div>
              <span className="pass-label">Date & Time</span>
              <p className="pass-val">
                <Calendar size={14} aria-hidden="true" />
                <span>
                  {fullDate} • {booking.eventTime}
                </span>
              </p>
            </div>

            <div>
              <span className="pass-label">Venue</span>
              <p className="pass-val">
                <MapPin size={14} aria-hidden="true" />
                <span>
                  {booking.eventVenue}
                  {booking.eventArea ? `, ${booking.eventArea}` : ''}, {booking.eventCity}
                </span>
              </p>
            </div>

            <div>
              <span className="pass-label">Attendee</span>
              <p className="pass-val">
                <User size={14} aria-hidden="true" />
                <span>{booking.attendeeName}</span>
              </p>
            </div>

            <div>
              <span className="pass-label">Total (Demo)</span>
              <p className="pass-val pass-total-val">{formatCurrency(booking.total)}</p>
            </div>
          </div>

          <div className="pass-tickets-box">
            <span className="pass-label">Selected Tickets ({booking.totalQuantity})</span>
            <ul>
              {booking.tickets.map((t) => (
                <li key={t.id}>
                  <span>
                    {t.quantity} × {t.name}
                  </span>
                  <strong>{formatCurrency(t.lineTotal)}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pass-tear-divider" aria-hidden="true">
          <span className="notch notch-left" />
          <span className="tear-line" />
          <span className="notch notch-right" />
        </div>

        <div className="pass-qr-footer">
          <svg
            className="demo-qr-svg"
            viewBox="0 0 84 84"
            role="img"
            aria-label={`Demo QR Pass for ${booking.reference}`}
          >
            <rect width="84" height="84" rx="10" fill="#0A0E1A" />
            <rect x="8" y="8" width="22" height="22" rx="4" stroke="#A855F7" strokeWidth="4" fill="none" />
            <rect x="15" y="15" width="8" height="8" rx="1.5" fill="#DDD6FE" />
            <rect x="54" y="8" width="22" height="22" rx="4" stroke="#A855F7" strokeWidth="4" fill="none" />
            <rect x="61" y="15" width="8" height="8" rx="1.5" fill="#DDD6FE" />
            <rect x="8" y="54" width="22" height="22" rx="4" stroke="#A855F7" strokeWidth="4" fill="none" />
            <rect x="15" y="61" width="8" height="8" rx="1.5" fill="#DDD6FE" />
            <path
              d="M38 10h8v8h-8zM38 24h8v6h-8zM10 38h10v8H10zM26 38h10v8H26zM42 38h12v12H42zM60 38h14v8H60zM38 56h10v8H38zM54 54h10v10H54zM68 54h8v14h-8zM38 70h14v6H38zM58 70h16v6H58z"
              fill="#C4B5FD"
            />
          </svg>
          <div className="pass-qr-copy">
            <strong>Demo Digital Check-In Code</strong>
            <p>Present this prototype summary in My Bookings anytime.</p>
          </div>
        </div>
      </article>

      <div className="confirm-actions">
        <Link to="/bookings" className="btn btn-primary">
          <Ticket size={18} aria-hidden="true" />
          <span>View My Bookings</span>
        </Link>
        <Link to="/" className="btn btn-secondary">
          <Home size={18} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
