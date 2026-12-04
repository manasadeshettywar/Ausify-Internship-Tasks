import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, MapPin, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SearchBar } from '../components/common/SearchBar';
import { CategoryPills } from '../components/common/CategoryPills';
import { CityPickerModal } from '../components/common/CityPickerModal';
import { FeaturedCard } from '../components/events/FeaturedCard';
import { EventCard } from '../components/events/EventCard';
import './HomePage.css';

export function HomePage() {
  const { events, profile, updateProfile } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cityModalOpen, setCityModalOpen] = useState(false);

  const firstName = profile.name.trim().split(/\s+/)[0] || 'Guest';

  const matchesFilters = useMemo(() => {
    const q = query.trim().toLowerCase();
    const targetCategory = selectedCategory.trim().toLowerCase();
    return events.filter((event) => {
      const areaMatch = profile.city === 'All Hyderabad' || event.area === profile.city;
      const categoryMatch =
        targetCategory === 'all' || event.category.trim().toLowerCase() === targetCategory;
      const queryMatch =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.subtitle.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q) ||
        event.area.toLowerCase().includes(q) ||
        event.city.toLowerCase().includes(q) ||
        event.category.toLowerCase().includes(q);
      return areaMatch && categoryMatch && queryMatch;
    });
  }, [events, profile.city, selectedCategory, query]);

  const featuredEvents = useMemo(
    () => matchesFilters.filter((event) => event.featured),
    [matchesFilters]
  );

  const upcomingEvents = useMemo(
    () => [...matchesFilters].sort((a, b) => a.date.localeCompare(b.date)),
    [matchesFilters]
  );

  const handleSearchSubmit = (val) => {
    const params = new URLSearchParams();
    if (val.trim()) params.set('q', val.trim());
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    navigate(`/explore${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const exploreLink =
    selectedCategory === 'All'
      ? '/explore'
      : `/explore?category=${encodeURIComponent(selectedCategory)}`;

  return (
    <div className="home-page">
      <section className="welcome-hero">
        <div className="welcome-top-row">
          <button
            type="button"
            className="city-chip"
            onClick={() => setCityModalOpen(true)}
            aria-label={`Selected area: ${profile.city}. Tap to change`}
          >
            <MapPin size={15} className="city-chip-pin" aria-hidden="true" />
            <span>
              {profile.city === 'All Hyderabad' ? 'Hyderabad, TS' : `${profile.city}, Hyd`}
            </span>
            <ChevronDown size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="welcome-copy">
          <p className="welcome-kicker">Hello, {firstName}</p>
          <h1 className="welcome-title">
            Discover Hyderabad <span className="text-gradient">live events</span>
          </h1>
        </div>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSearchSubmit}
          placeholder="Search HITEX, T-Hub, Madhapur, concerts..."
        />
      </section>

      <section className="home-section" aria-label="Event categories">
        <CategoryPills selected={selectedCategory} onSelect={setSelectedCategory} />
      </section>

      {featuredEvents.length > 0 && (
        <section className="home-section" aria-labelledby="featured-heading">
          <div className="section-header">
            <h2 id="featured-heading" className="section-title">
              Featured Events
            </h2>
            <Link to={exploreLink} className="section-link">
              <span>See all</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="featured-carousel">
            {featuredEvents.map((event) => (
              <div key={event.id} className="featured-slide">
                <FeaturedCard event={event} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="home-section" aria-labelledby="upcoming-heading">
        <div className="section-header">
          <h2 id="upcoming-heading" className="section-title">
            Upcoming Events
            {selectedCategory !== 'All' ? ` • ${selectedCategory}` : ''}
          </h2>
          <Link to={exploreLink} className="section-link">
            <span>Browse all</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="events-grid">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon" aria-hidden="true">
              <Sparkles size={24} />
            </div>
            <h3>
              {selectedCategory !== 'All'
                ? `No ${selectedCategory.toLowerCase()} events found`
                : `No matching events in ${profile.city}`}
            </h3>
            <p className="empty-subtext">
              Try switching back to All Hyderabad or clearing your search filter.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
                updateProfile({ city: 'All Hyderabad' });
              }}
            >
              Reset Home Filters
            </button>
          </div>
        )}
      </section>

      <CityPickerModal
        open={cityModalOpen}
        currentCity={profile.city}
        onSelectCity={(city) => updateProfile({ city })}
        onClose={() => setCityModalOpen(false)}
      />
    </div>
  );
}
