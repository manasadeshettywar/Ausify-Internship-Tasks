import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Heart, MapPin, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HYDERABAD_AREAS, EVENT_CATEGORIES, getStartingPrice } from '../data/events';
import { SearchBar } from '../components/common/SearchBar';
import { CategoryPills } from '../components/common/CategoryPills';
import { EventCard } from '../components/events/EventCard';
import './ExplorePage.css';

export function ExplorePage() {
  const { events, savedIds } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get('category');
  const category =
    EVENT_CATEGORIES.find(
      (c) => c.toLowerCase() === (rawCategory || '').trim().toLowerCase()
    ) || 'All';
  const query = searchParams.get('q') || '';
  const savedOnly = searchParams.get('saved') === 'true';

  const [area, setArea] = useState('All Hyderabad');
  const [sortBy, setSortBy] = useState('date');

  const syncParams = (nextQ, nextCat, nextSaved) => {
    const params = new URLSearchParams();
    if (nextQ) params.set('q', nextQ);
    if (nextCat !== 'All') params.set('category', nextCat);
    if (nextSaved) params.set('saved', 'true');
    setSearchParams(params, { replace: true });
  };

  const handleQueryChange = (val) => {
    syncParams(val, category, savedOnly);
  };

  const handleCategorySelect = (cat) => {
    syncParams(query, cat, savedOnly);
  };

  const handleToggleSavedOnly = () => {
    syncParams(query, category, !savedOnly);
  };

  const resetFilters = () => {
    setArea('All Hyderabad');
    setSortBy('date');
    setSearchParams({}, { replace: true });
  };

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const targetCategory = category.trim().toLowerCase();
    const list = events.filter((event) => {
      if (targetCategory !== 'all' && event.category.trim().toLowerCase() !== targetCategory) {
        return false;
      }
      if (area !== 'All Hyderabad' && event.area !== area) return false;
      if (savedOnly && !savedIds.includes(event.id)) return false;
      if (!q) return true;
      return (
        event.title.toLowerCase().includes(q) ||
        event.subtitle.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q) ||
        event.area.toLowerCase().includes(q) ||
        event.city.toLowerCase().includes(q) ||
        event.category.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
    }
    if (sortBy === 'popular') {
      return [...list].sort((a, b) => b.attendeesCount - a.attendeesCount);
    }
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }, [events, category, area, savedOnly, savedIds, query, sortBy]);

  return (
    <div className="explore-page">
      <header className="explore-header">
        <div>
          <h1 className="explore-title">Explore Events</h1>
          <p className="explore-subtitle">
            Browse concerts, tech summits, art, food, cinema &amp; sports across Hyderabad.
          </p>
        </div>
      </header>

      <div className="explore-controls">
        <SearchBar
          value={query}
          onChange={handleQueryChange}
          placeholder="Search Madhapur, Gachibowli, HITEX, T-Hub..."
        />

        <CategoryPills selected={category} onSelect={handleCategorySelect} />

        <div className="explore-filters-row">
          <label className="filter-select-wrap">
            <MapPin size={15} className="filter-icon" aria-hidden="true" />
            <span className="sr-only">Filter by Hyderabad area</span>
            <select
              className="filter-select"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              aria-label="Filter by Hyderabad area"
            >
              {HYDERABAD_AREAS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-select-wrap">
            <SlidersHorizontal size={15} className="filter-icon" aria-hidden="true" />
            <span className="sr-only">Sort events</span>
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort events"
            >
              <option value="date">Soonest Date</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="popular">Most Popular</option>
            </select>
          </label>

          <button
            type="button"
            className={`saved-filter-btn ${savedOnly ? 'is-active' : ''}`}
            onClick={handleToggleSavedOnly}
            aria-pressed={savedOnly}
          >
            <Heart size={15} fill={savedOnly ? 'currentColor' : 'none'} aria-hidden="true" />
            <span>Saved ({savedIds.length})</span>
          </button>
        </div>
      </div>

      <div className="explore-meta-bar">
        <span className="explore-count">
          Showing <strong>{filteredEvents.length}</strong> of {events.length} events
        </span>
        {(query || category !== 'All' || area !== 'All Hyderabad' || savedOnly) && (
          <button type="button" className="reset-link-btn" onClick={resetFilters}>
            Clear all
          </button>
        )}
      </div>

      {filteredEvents.length > 0 ? (
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon" aria-hidden="true">
            <Compass size={26} />
          </div>
          <h3>
            {category !== 'All'
              ? `No ${category.toLowerCase()} events found`
              : 'No events match your filters'}
          </h3>
          <p className="empty-subtext">
            Try clearing your search keyword or switching to another category.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
