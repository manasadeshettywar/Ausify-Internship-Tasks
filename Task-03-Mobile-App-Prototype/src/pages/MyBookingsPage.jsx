import { Link } from 'react-router-dom';
import { Calendar, Compass, ExternalLink, MapPin, QrCode, Ticket, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatEventDate } from '../utils/formatters';
import './MyBookingsPage.css';

export function MyBookingsPage() {
  const { bookings, cancelBooking } = useApp();

  const totalPasses = bookings.reduce((sum, b) => sum + b.totalQuantity, 0);

  return (
    <div className="bookings-page">
      <header className="bookings-header">
        <div>
          <h1 className="bookings-title">My Bookings</h1>
          <p className="bookings-subtitle">
            {bookings.length > 0
              ? `${bookings.length} demo ${bookings.length === 1 ? 'reservation' : 'reservations'} • ${totalPasses} ${totalPasses === 1 ? 'pass' : 'passes'} stored locally`
              : 'Your confirmed demo event passes appear here.'}
          </p>
        </div>
        <span className="demo-pill">Saved in localStorage</span>
      </header>

      {bookings.length > 0 ? (
        <div className="bookings-list">
          {bookings.map((booking) => {
            const { fullDate } = formatEventDate(booking.eventDate);
            const ticketSummary = booking.tickets
              .map((t) => `${t.quantity} × ${t.name}`)
              .join(', ');

            return (
              <article key={booking.id} className="booking-item-card">
                <Link to={`/events/${booking.eventId}`} className="booking-item-img-link">
                  <img
                    src={booking.eventImage}
                    alt={booking.eventTitle}
                    className="booking-item-img"
                  />
                </Link>

                <div className="booking-item-body">
                  <div className="booking-item-top">
                    <span className="booking-status-pill">{booking.status}</span>
                    <span className="booking-ref-tag">{booking.reference}</span>
                  </div>

                  <h2 className="booking-item-title">
                    <Link to={`/events/${booking.eventId}`} className="booking-title-link">
                      {booking.eventTitle}
                    </Link>
                  </h2>

                  <div className="booking-item-meta">
                    <p>
                      <Calendar size={14} aria-hidden="true" />
                      <span>
                        {fullDate} • {booking.eventTime}
                      </span>
                    </p>
                    <p>
                      <MapPin size={14} aria-hidden="true" />
                      <span>
                        {booking.eventVenue}
                        {booking.eventArea ? `, ${booking.eventArea}` : ''}, {booking.eventCity}
                      </span>
                    </p>
                  </div>

                  <Link to={`/events/${booking.eventId}`} className="booking-details-link">
                    <span>View Event Details</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </Link>

                  <div className="booking-item-summary">
                    <span>{ticketSummary}</span>
                    <strong>{formatCurrency(booking.total)}</strong>
                  </div>

                  <div className="booking-item-actions">
                    <Link
                      to={`/booking-confirmation/${booking.id}`}
                      className="btn btn-primary booking-action-btn"
                    >
                      <QrCode size={16} aria-hidden="true" />
                      <span>View Pass</span>
                    </Link>

                    <button
                      type="button"
                      className="btn btn-danger-ghost booking-action-btn"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                      <span>Cancel Demo</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon" aria-hidden="true">
            <Ticket size={26} />
          </div>
          <h2>No bookings yet</h2>
          <p className="empty-subtext">
            Pick an event from Explore, select your ticket tiers, and confirm a demo pass to see
            it saved here.
          </p>
          <Link to="/explore" className="btn btn-primary">
            <Compass size={17} aria-hidden="true" />
            <span>Explore Events</span>
          </Link>
        </div>
      )}
    </div>
  );
}
