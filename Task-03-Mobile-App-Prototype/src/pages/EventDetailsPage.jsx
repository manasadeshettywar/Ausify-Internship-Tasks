import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Share2,
  ShieldCheck,
  Ticket,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getStartingPrice } from '../data/events';
import { formatCurrency, formatEventDate } from '../utils/formatters';
import './EventDetailsPage.css';

export function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, savedIds, toggleSaveEvent, showToast } = useApp();

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          <Ticket size={24} />
        </div>
        <h1>Event not found</h1>
        <p className="empty-subtext">
          This event could not be located. Browse our active lineup instead.
        </p>
        <Link to="/explore" className="btn btn-primary">
          Back to Explore
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(event.id);
  const minPrice = getStartingPrice(event);
  const { fullDate } = formatEventDate(event.date);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: event.title,
          text: `${event.title} at ${event.venue}`,
          url: shareUrl,
        });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Event link copied to clipboard', 'success');
        return;
      }
    } catch {
      // User cancelled native share or clipboard denied
    }
    showToast('Event link ready to share', 'info');
  };

  return (
    <div className="details-page">
      <div className="details-hero">
        <img src={event.image} alt={event.title} className="details-hero-img" />
        <div className="details-hero-scrim" aria-hidden="true" />

        <div className="details-hero-bar">
          <button
            type="button"
            className="hero-icon-btn"
            onClick={() => {
              if (window.history.state?.idx > 0) {
                navigate(-1);
              } else {
                navigate('/explore');
              }
            }}
            aria-label="Go back"
          >
            <ArrowLeft size={19} aria-hidden="true" />
          </button>

          <div className="hero-actions-right">
            <button
              type="button"
              className="hero-icon-btn"
              onClick={handleShare}
              aria-label="Share event"
            >
              <Share2 size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`hero-icon-btn ${isSaved ? 'is-saved' : ''}`}
              onClick={() => toggleSaveEvent(event.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save event'}
              aria-pressed={isSaved}
            >
              <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="details-hero-badges">
          <span className="featured-category-badge">{event.category}</span>
          <span className="details-attendees-pill">
            <Users size={13} aria-hidden="true" />
            <span>{event.attendeesCount}+ going</span>
          </span>
        </div>
      </div>

      <div className="details-layout">
        <div className="details-main">
          <div className="details-heading-block">
            <h1 className="details-title">{event.title}</h1>
            <p className="details-subtitle">{event.subtitle}</p>
          </div>

          <div className="details-info-grid">
            <div className="info-tile">
              <span className="info-tile-icon" aria-hidden="true">
                <Calendar size={18} />
              </span>
              <div>
                <p className="info-tile-label">Date & Time</p>
                <p className="info-tile-value">{fullDate}</p>
                <p className="info-tile-sub">
                  <Clock size={12} aria-hidden="true" /> Doors open {event.time}
                </p>
              </div>
            </div>

            <div className="info-tile">
              <span className="info-tile-icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div>
                <p className="info-tile-label">Venue</p>
                <p className="info-tile-value">{event.venue}</p>
                <p className="info-tile-sub">
                  {event.area}, {event.city}
                </p>
              </div>
            </div>
          </div>

          <div className="organizer-card">
            <div className="organizer-avatar" aria-hidden="true">
              {event.organizer.name.charAt(0)}
            </div>
            <div className="organizer-meta">
              <p className="organizer-name">{event.organizer.name}</p>
              <p className="organizer-badge">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>{event.organizer.badge}</span>
              </p>
            </div>
          </div>

          <section className="details-section" aria-labelledby="about-heading">
            <h2 id="about-heading" className="details-section-title">
              About This Event
            </h2>
            <p className="details-description">{event.description}</p>
          </section>

          <section className="details-section" aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className="details-section-title">
              Experience Highlights
            </h2>
            <ul className="highlights-list">
              {event.highlights.map((item) => (
                <li key={item} className="highlight-item">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="details-booking-card">
          <div className="booking-card-top">
            <div>
              <p className="booking-card-label">Ticket Price</p>
              <p className="booking-card-price">
                From <span>{formatCurrency(minPrice)}</span>
              </p>
            </div>
            <span className="status-pill">Instant E-Ticket</span>
          </div>

          <div className="tier-preview-list">
            {event.tickets.map((tier) => (
              <div key={tier.id} className="tier-preview-row">
                <span>{tier.name}</span>
                <strong>{formatCurrency(tier.price)}</strong>
              </div>
            ))}
          </div>

          <Link to={`/events/${event.id}/tickets`} className="btn btn-primary booking-cta-btn">
            <Ticket size={18} aria-hidden="true" />
            <span>Book Tickets</span>
          </Link>

          <p className="booking-card-note">
            Instant confirmation with digital QR pass.
          </p>
        </aside>
      </div>
    </div>
  );
}
