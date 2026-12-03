import { Link } from 'react-router-dom';
import { Heart, MapPin, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getStartingPrice } from '../../data/events';
import { formatCurrency, formatEventDate } from '../../utils/formatters';
import './EventCard.css';

export function EventCard({ event }) {
  const { savedIds, toggleSaveEvent } = useApp();
  const isSaved = savedIds.includes(event.id);
  const { monthShort, dayNum } = formatEventDate(event.date);
  const minPrice = getStartingPrice(event);

  return (
    <article className="event-card">
      <div className="event-card-media">
        <img
          src={event.image}
          alt={event.title}
          className="event-card-img"
          loading="lazy"
        />
        <div className="event-date-badge" aria-label={`${monthShort} ${dayNum}`}>
          <span className="event-date-month">{monthShort}</span>
          <span className="event-date-day">{dayNum}</span>
        </div>
        <button
          type="button"
          className={`card-save-btn event-card-save ${isSaved ? 'is-saved' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleSaveEvent(event.id);
          }}
          aria-label={isSaved ? `Remove ${event.title} from saved` : `Save ${event.title}`}
          aria-pressed={isSaved}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <div className="event-card-content">
        <div className="event-card-top-row">
          <span className="event-cat-tag">{event.category}</span>
          <span className="event-time-text">{event.time}</span>
        </div>

        <h3 className="event-card-title">
          <Link to={`/events/${event.id}`} className="card-link">
            {event.title}
          </Link>
        </h3>

        <p className="event-card-venue">
          <MapPin size={14} aria-hidden="true" />
          <span>
            {event.venue} • {event.area}, Hyderabad
          </span>
        </p>

        <div className="event-card-footer">
          <span className="event-attendees">
            <Users size={14} aria-hidden="true" />
            <span>{event.attendeesCount}+ going</span>
          </span>
          <span className="event-price-tag">
            From <strong>{formatCurrency(minPrice)}</strong>
          </span>
        </div>
      </div>
    </article>
  );
}
