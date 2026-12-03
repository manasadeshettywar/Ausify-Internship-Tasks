import { Link } from 'react-router-dom';
import { Calendar, Heart, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getStartingPrice } from '../../data/events';
import { formatCurrency, formatEventDate } from '../../utils/formatters';
import './FeaturedCard.css';

export function FeaturedCard({ event }) {
  const { savedIds, toggleSaveEvent } = useApp();
  const isSaved = savedIds.includes(event.id);
  const { monthShort, dayNum } = formatEventDate(event.date);
  const minPrice = getStartingPrice(event);

  return (
    <article className="featured-card">
      <img
        src={event.image}
        alt={event.title}
        className="featured-card-img"
        loading="eager"
      />
      <div className="featured-card-scrim" aria-hidden="true" />

      <div className="featured-card-top">
        <span className="featured-category-badge">{event.category}</span>
        <button
          type="button"
          className={`card-save-btn ${isSaved ? 'is-saved' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleSaveEvent(event.id);
          }}
          aria-label={isSaved ? `Remove ${event.title} from saved` : `Save ${event.title}`}
          aria-pressed={isSaved}
        >
          <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <div className="featured-card-body">
        <div className="featured-date-chip">
          <Calendar size={13} aria-hidden="true" />
          <span>
            {monthShort} {dayNum} • {event.time}
          </span>
        </div>

        <h3 className="featured-card-title">
          <Link to={`/events/${event.id}`} className="card-link">
            {event.title}
          </Link>
        </h3>

        <div className="featured-card-meta">
          <span className="featured-venue">
            <MapPin size={14} aria-hidden="true" />
            <span>
              {event.venue}, {event.area}
            </span>
          </span>
          <span className="featured-price">From {formatCurrency(minPrice)}</span>
        </div>
      </div>
    </article>
  );
}
