import { useMemo, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Eye,
  HandHeart,
  MapPin,
  Package,
  Search,
  Truck,
} from 'lucide-react';
import { DonationDetailDialog } from '../components/common/DonationDetailDialog';
import { EmptyState } from '../components/common/EmptyState';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatCard } from '../components/common/StatCard';
import { StatusPill } from '../components/common/StatusPill';
import { DONATION_STATUSES, FOOD_CATEGORIES } from '../data/initialPlatformData';
import { useSharePlate } from '../hooks/useSharePlate';
import { formatDateTime, formatTimeRemaining, getStatusTone } from '../utils/dateTime';
import './NgoDashboardPage.css';

export function NgoDashboardPage() {
  const {
    donations,
    ngos,
    activeNgoId,
    setActiveNgoId,
    acceptDonationByNgo,
  } = useSharePlate();

  const [activeTab, setActiveTab] = useState('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [acceptedScope, setAcceptedScope] = useState('mine');
  const [detailDonation, setDetailDonation] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const verifiedNgos = useMemo(
    () => ngos.filter((ngo) => ngo.status === 'Verified'),
    [ngos],
  );

  const activeNgo =
    ngos.find((ngo) => ngo.id === activeNgoId) || verifiedNgos[0] || ngos[0];

  const availableDonations = useMemo(
    () => donations.filter((d) => d.status === DONATION_STATUSES.AVAILABLE),
    [donations],
  );

  const locations = useMemo(() => {
    const areaSet = new Set(availableDonations.map((d) => d.locationArea).filter(Boolean));
    return ['All', ...Array.from(areaSet)];
  }, [availableDonations]);

  const filteredAvailable = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableDonations.filter((item) => {
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesLocation =
        locationFilter === 'All' || item.locationArea === locationFilter;
      const matchesQuery =
        !q ||
        item.foodName.toLowerCase().includes(q) ||
        item.donorName.toLowerCase().includes(q) ||
        item.pickupAddress.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesLocation && matchesQuery;
    });
  }, [availableDonations, categoryFilter, locationFilter, searchQuery]);

  const allAcceptedDonations = useMemo(
    () =>
      donations.filter((d) =>
        [
          DONATION_STATUSES.ACCEPTED,
          DONATION_STATUSES.ASSIGNED,
          DONATION_STATUSES.PICKED_UP,
          DONATION_STATUSES.DELIVERED,
        ].includes(d.status),
      ),
    [donations],
  );

  const myAcceptedDonations = useMemo(
    () => allAcceptedDonations.filter((d) => d.acceptedByNgoId === activeNgo?.id),
    [allAcceptedDonations, activeNgo],
  );

  const visibleAccepted = acceptedScope === 'mine' ? myAcceptedDonations : allAcceptedDonations;

  const stats = useMemo(
    () => ({
      availableCount: availableDonations.length,
      acceptedMine: myAcceptedDonations.length,
      inTransitMine: myAcceptedDonations.filter((d) =>
        [DONATION_STATUSES.ASSIGNED, DONATION_STATUSES.PICKED_UP].includes(d.status),
      ).length,
      deliveredMine: myAcceptedDonations.filter(
        (d) => d.status === DONATION_STATUSES.DELIVERED,
      ).length,
    }),
    [availableDonations.length, myAcceptedDonations],
  );

  const handleAcceptDonation = (donationId) => {
    if (!activeNgo || activeNgo.status !== 'Verified') {
      setFeedback({
        type: 'error',
        message: 'Selected NGO is paused. Switch to a verified NGO partner to accept food.',
      });
      return;
    }

    const result = acceptDonationByNgo(donationId, activeNgo.id);
    if (result.ok) {
      setDetailDonation(null);
      setFeedback({
        type: 'success',
        message: `Accepted donation for ${activeNgo.name}. Volunteer dispatch has been updated.`,
      });
    } else {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setLocationFilter('All');
  };

  return (
    <div className="workspace-page">
      <section className="workspace-header" aria-labelledby="ngo-page-title">
        <div className="workspace-header__top">
          <div>
            <p className="workspace-header__eyebrow">NGO Partner Workspace</p>
            <h1 id="ngo-page-title" className="workspace-header__title">
              Discover &amp; Accept Surplus Donations
            </h1>
            <p className="workspace-header__subtitle">
              Browse available food nearby, inspect preparation and expiry windows, accept
              batches for your pantry, and monitor incoming deliveries.
            </p>
          </div>

          <div className="workspace-header__controls">
            <div className="identity-switcher">
              <label htmlFor="active-ngo-select">Active NGO</label>
              <select
                id="active-ngo-select"
                value={activeNgo?.id || ''}
                onChange={(e) => setActiveNgoId(e.target.value)}
              >
                {ngos.map((ngo) => (
                  <option key={ngo.id} value={ngo.id}>
                    {ngo.name} ({ngo.status})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <nav className="workspace-tabs" aria-label="NGO sections">
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'browse' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('browse')}
          >
            <span>Browse Available</span>
            <span className="workspace-tab__count">{availableDonations.length}</span>
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'accepted' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('accepted')}
          >
            <span>Accepted Donations</span>
            <span className="workspace-tab__count">{myAcceptedDonations.length}</span>
          </button>
        </nav>
      </section>

      <FeedbackBanner feedback={feedback} onDismiss={() => setFeedback(null)} />

      <section className="stat-grid" aria-label="NGO dashboard metrics">
        <StatCard
          label="Available Listings"
          value={stats.availableCount}
          hint="Ready for NGO claim"
          icon={Package}
          tone="forest"
        />
        <StatCard
          label="Accepted by NGO"
          value={stats.acceptedMine}
          hint={activeNgo?.name || 'Active NGO'}
          icon={Building2}
          tone="sage"
        />
        <StatCard
          label="In Transit / Assigned"
          value={stats.inTransitMine}
          hint="Volunteer pickup underway"
          icon={Truck}
          tone="orange"
        />
        <StatCard
          label="Received"
          value={stats.deliveredMine}
          hint="Completed deliveries"
          icon={CheckCircle2}
          tone="neutral"
        />
      </section>

      {activeTab === 'browse' ? (
        <section className="surface-panel" aria-labelledby="browse-donations-heading">
          <div className="surface-panel__header">
            <div>
              <h2 id="browse-donations-heading" className="surface-panel__title">
                Available Food Donations
              </h2>
              <p className="surface-panel__subtitle">
                Filter by category or neighborhood and inspect handling notes before accepting.
              </p>
            </div>
          </div>

          <search className="ngo-search-bar" aria-label="Filter available donations">
            <div className="field">
              <label htmlFor="ngo-search-input" className="field__label">
                Search Food or Donor
              </label>
              <div className="search-input-wrap">
                <Search size={16} className="search-input-wrap__icon" aria-hidden="true" />
                <input
                  id="ngo-search-input"
                  type="search"
                  className="field__control search-input-wrap__control"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rice, bakery, produce, donor..."
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="ngo-category-filter" className="field__label">
                Category
              </label>
              <select
                id="ngo-category-filter"
                className="field__control"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                {FOOD_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="ngo-location-filter" className="field__label">
                Location Area
              </label>
              <select
                id="ngo-location-filter"
                className="field__control"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>
          </search>

          {filteredAvailable.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No available donations match these filters"
              description="Adjust your search query, category, or location filter to view other listings."
              actionLabel="Clear Filters"
              onAction={resetFilters}
            />
          ) : (
            <div className="ngo-cards-grid">
              {filteredAvailable.map((donation) => (
                <article key={donation.id} className="ngo-card">
                  <div className="ngo-card__top">
                    <StatusPill tone="sage">{donation.category}</StatusPill>
                    <StatusPill tone="orange">
                      {formatTimeRemaining(donation.expiryTime)}
                    </StatusPill>
                  </div>

                  <h3 className="ngo-card__title">{donation.foodName}</h3>
                  <p className="ngo-card__donor">{donation.donorName}</p>
                  <p className="ngo-card__desc">{donation.description}</p>

                  <div className="ngo-card__details">
                    <span>
                      <Package size={14} aria-hidden="true" />
                      {donation.quantity}
                    </span>
                    <span>
                      <MapPin size={14} aria-hidden="true" />
                      {donation.locationArea} · {donation.pickupAddress}
                    </span>
                    <span>
                      <Clock size={14} aria-hidden="true" />
                      Prepared {formatDateTime(donation.preparationTime)}
                    </span>
                  </div>

                  <div className="ngo-card__actions">
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => setDetailDonation(donation)}
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>View Details</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => handleAcceptDonation(donation.id)}
                    >
                      <HandHeart size={14} aria-hidden="true" />
                      <span>Accept Donation</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="surface-panel" aria-labelledby="accepted-donations-heading">
          <div className="surface-panel__header">
            <div>
              <h2 id="accepted-donations-heading" className="surface-panel__title">
                Accepted Donations &amp; Delivery Status
              </h2>
              <p className="surface-panel__subtitle">
                Monitor volunteer assignment and transit status for claimed surplus batches.
              </p>
            </div>

            <div className="donor-scope-toggle" role="group" aria-label="Accepted scope">
              <button
                type="button"
                className={`scope-btn ${acceptedScope === 'mine' ? 'is-active' : ''}`}
                onClick={() => setAcceptedScope('mine')}
              >
                {activeNgo?.name || 'My NGO'}
              </button>
              <button
                type="button"
                className={`scope-btn ${acceptedScope === 'all' ? 'is-active' : ''}`}
                onClick={() => setAcceptedScope('all')}
              >
                All NGOs
              </button>
            </div>
          </div>

          {visibleAccepted.length === 0 ? (
            <EmptyState
              icon={Building2}
              title="No accepted donations yet"
              description="Browse available surplus listings to accept food for your organization."
              actionLabel="Browse Available Food"
              onAction={() => setActiveTab('browse')}
            />
          ) : (
            <div className="table-region" tabIndex={0} role="region" aria-label="Accepted donations">
              <table className="data-table data-table--stack">
                <thead>
                  <tr>
                    <th>Food Donation</th>
                    <th>Donor</th>
                    <th>NGO</th>
                    <th>Volunteer</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleAccepted.map((item) => (
                    <tr key={item.id}>
                      <th>
                        <div>{item.foodName}</div>
                        <div className="table-subtext">{item.quantity}</div>
                      </th>
                      <td data-label="Donor">{item.donorName}</td>
                      <td data-label="NGO">{item.acceptedByNgoName || '—'}</td>
                      <td data-label="Volunteer">
                        {item.assignedVolunteerName || 'Awaiting volunteer'}
                      </td>
                      <td data-label="Status">
                        <StatusPill tone={getStatusTone(item.status)}>{item.status}</StatusPill>
                      </td>
                      <td data-label="Action">
                        <button
                          type="button"
                          className="btn btn--secondary btn--sm"
                          onClick={() => setDetailDonation(item)}
                        >
                          <Eye size={14} aria-hidden="true" />
                          <span>Details</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      <DonationDetailDialog
        donation={detailDonation}
        onClose={() => setDetailDonation(null)}
        primaryActionLabel={
          detailDonation?.status === DONATION_STATUSES.AVAILABLE ? 'Accept Donation' : undefined
        }
        onPrimaryAction={
          detailDonation?.status === DONATION_STATUSES.AVAILABLE ? handleAcceptDonation : undefined
        }
      />
    </div>
  );
}
