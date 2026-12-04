import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Info,
  MapPin,
  Minus,
  Plus,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatEventDate } from '../utils/formatters';
import './TicketSelectionPage.css';

export function TicketSelectionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, bookings, profile, createBooking, showToast } = useApp();

  const event = events.find((item) => item.id === id);

  const [quantities, setQuantities] = useState(() => {
    if (!event) return {};
    return { [event.tickets[0].id]: 1 };
  });
  const [attendeeName, setAttendeeName] = useState(profile.name);
  const [attendeeEmail, setAttendeeEmail] = useState(profile.email);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (event) {
      setQuantities({ [event.tickets[0].id]: 1 });
    } else {
      setQuantities({});
    }
    setErrorMsg('');
    setIsSubmitting(false);
  }, [id, event]);

  const selectedTickets = useMemo(() => {
    if (!event) return [];
    return event.tickets
      .filter((tier) => (quantities[tier.id] || 0) > 0)
      .map((tier) => ({
        id: tier.id,
        name: tier.name,
        price: tier.price,
        quantity: quantities[tier.id],
        lineTotal: tier.price * quantities[tier.id],
      }));
  }, [event, quantities]);

  if (!event) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          <Ticket size={24} />
        </div>
        <h1>Event not found</h1>
        <Link to="/explore" className="btn btn-primary">
          Browse Events
        </Link>
      </div>
    );
  }

  const totalCount = selectedTickets.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = selectedTickets.reduce((sum, item) => sum + item.lineTotal, 0);
  const serviceFee = Math.round(subtotal * 0.05 * 100) / 100;
  const total = Math.round((subtotal + serviceFee) * 100) / 100;
  const { fullDate } = formatEventDate(event.date);

  const updateQty = (tierId, delta, maxAvailable) => {
    setErrorMsg('');
    setQuantities((prev) => {
      const current = prev[tierId] || 0;
      const maxCap = Math.min(6, maxAvailable);
      const next = Math.max(0, Math.min(maxCap, current + delta));
      return { ...prev, [tierId]: next };
    });
  };

  const existingEventBookings = bookings.filter((b) => b.eventId === event.id);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (totalCount === 0) {
      setErrorMsg('Please select at least 1 ticket to continue.');
      return;
    }
    if (!attendeeName.trim() || attendeeName.trim().length < 2) {
      setErrorMsg('Please enter a valid attendee full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(attendeeEmail.trim())) {
      setErrorMsg('Please enter a valid email address for your tickets.');
      return;
    }

    setIsSubmitting(true);
    const booking = createBooking({
      event,
      selectedTickets,
      attendeeName: attendeeName.trim(),
      attendeeEmail: attendeeEmail.trim(),
      subtotal,
      serviceFee,
      total,
    });

    showToast('Booking confirmed!', 'success');
    navigate(`/booking-confirmation/${booking.id}`);
  };

  return (
    <div className="ticket-page">
      <div className="ticket-top-bar">
        <button
          type="button"
          className="back-pill-btn"
          onClick={() => navigate(`/events/${event.id}`)}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Event Details</span>
        </button>
        <span className="status-pill">
          <Sparkles size={13} aria-hidden="true" />
          <span>Step 2 of 2</span>
        </span>
      </div>

      <div className="ticket-event-mini">
        <img src={event.image} alt={event.title} className="ticket-mini-img" />
        <div className="ticket-mini-info">
          <span className="event-cat-tag">{event.category}</span>
          <h1>{event.title}</h1>
          <p>
            <Calendar size={13} aria-hidden="true" />
            <span>
              {fullDate} • {event.time}
            </span>
          </p>
          <p>
            <MapPin size={13} aria-hidden="true" />
            <span>
              {event.venue}, {event.area}, {event.city}
            </span>
          </p>
        </div>
      </div>

      {existingEventBookings.length > 0 && (
        <div className="existing-booking-banner" role="note">
          <Info size={17} aria-hidden="true" />
          <p>
            You already have {existingEventBookings.length}{' '}
            {existingEventBookings.length === 1 ? 'confirmed booking' : 'confirmed bookings'} for
            this event.{' '}
            <Link to="/bookings" className="banner-inline-link">
              View in My Bookings
            </Link>
          </p>
        </div>
      )}

      <form className="ticket-layout" onSubmit={handleConfirm} noValidate>
        <div className="ticket-left-col">
          <section aria-labelledby="tiers-heading" className="ticket-section">
            <h2 id="tiers-heading" className="section-title">
              Select Ticket Types
            </h2>

            <div className="tiers-stack">
              {event.tickets.map((tier) => {
                const qty = quantities[tier.id] || 0;
                const isSelected = qty > 0;
                const maxCap = Math.min(6, tier.available);

                return (
                  <div
                    key={tier.id}
                    className={`tier-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <div className="tier-info">
                      <div className="tier-head">
                        <h3>{tier.name}</h3>
                        <span className="tier-price">{formatCurrency(tier.price)}</span>
                      </div>
                      <p className="tier-desc">{tier.description}</p>
                      <span className="tier-avail">{tier.available} passes left</span>
                    </div>

                    <div className="tier-controls">
                      <div className="stepper" role="group" aria-label={`${tier.name} quantity`}>
                        <button
                          type="button"
                          className="stepper-btn"
                          onClick={() => updateQty(tier.id, -1, tier.available)}
                          disabled={qty === 0}
                          aria-label={`Decrease ${tier.name} quantity`}
                        >
                          <Minus size={16} aria-hidden="true" />
                        </button>
                        <span className="stepper-value" aria-live="polite">
                          {qty}
                        </span>
                        <button
                          type="button"
                          className="stepper-btn is-plus"
                          onClick={() => updateQty(tier.id, 1, tier.available)}
                          disabled={qty >= maxCap}
                          aria-label={`Increase ${tier.name} quantity`}
                        >
                          <Plus size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="attendee-heading" className="ticket-section">
            <h2 id="attendee-heading" className="section-title">
              Attendee Details
            </h2>
            <div className="attendee-card">
              <label className="field-group">
                <span>Full Name</span>
                <input
                  type="text"
                  className="field-input"
                  value={attendeeName}
                  onChange={(e) => {
                    setErrorMsg('');
                    setAttendeeName(e.target.value);
                  }}
                  placeholder="Enter attendee name"
                  required
                />
              </label>

              <label className="field-group">
                <span>Email Address</span>
                <input
                  type="email"
                  className="field-input"
                  value={attendeeEmail}
                  onChange={(e) => {
                    setErrorMsg('');
                    setAttendeeEmail(e.target.value);
                  }}
                  placeholder="Enter email for your e-ticket"
                  required
                />
              </label>
            </div>
          </section>
        </div>

        <aside className="summary-card" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="summary-title">
            Order Summary
          </h2>

          {selectedTickets.length > 0 ? (
            <ul className="summary-lines">
              {selectedTickets.map((item) => (
                <li key={item.id} className="summary-line">
                  <span>
                    {item.quantity} × {item.name}
                  </span>
                  <strong>{formatCurrency(item.lineTotal)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="summary-empty">No tickets selected yet.</p>
          )}

          <div className="summary-breakdown">
            <div className="summary-row">
              <span>Subtotal ({totalCount} {totalCount === 1 ? 'ticket' : 'tickets'})</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Platform Fee (5%)</span>
              <span>{formatCurrency(serviceFee)}</span>
            </div>
            <div className="summary-total">
              <span>Total Amount</span>
              <strong>{formatCurrency(total)}</strong>
            </div>
          </div>

          {errorMsg && (
            <p className="form-error" role="alert">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary confirm-btn"
            disabled={totalCount === 0 || isSubmitting}
          >
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{isSubmitting ? 'Confirming...' : 'Confirm Booking'}</span>
          </button>

          <p className="summary-disclaimer">
            Instant e-ticket confirmation saved to My Bookings.
          </p>
        </aside>
      </form>
    </div>
  );
}
