import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  MapPin,
  Package,
  PlusCircle,
  Truck,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import { DonationDetailDialog } from '../components/common/DonationDetailDialog';
import { DonationForm } from '../components/common/DonationForm';
import { EmptyState } from '../components/common/EmptyState';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatCard } from '../components/common/StatCard';
import { StatusPill } from '../components/common/StatusPill';
import { DONATION_STATUSES } from '../data/initialPlatformData';
import { useSharePlate } from '../hooks/useSharePlate';
import { formatDateTime, formatTimeRemaining, getStatusTone } from '../utils/dateTime';
import './DonorDashboardPage.css';

const DONOR_PRESETS = [
  'Saffron Leaf Bistro',
  'Hearth & Crumb Bakery',
  'GreenBasket Neighborhood Market',
  'Civic Convention Catering',
  'Dakshin Spice Kitchen',
];

export function DonorDashboardPage() {
  const {
    donations,
    activeDonorName,
    setActiveDonorName,
    createDonation,
    updateDonation,
    cancelDonation,
  } = useSharePlate();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [statusFilter, setStatusFilter] = useState('All');
  const [scopeFilter, setScopeFilter] = useState('mine');
  const [editingDonation, setEditingDonation] = useState(null);
  const [detailDonation, setDetailDonation] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const donorOptions = useMemo(() => {
    const names = new Set(DONOR_PRESETS);
    donations.forEach((d) => names.add(d.donorName));
    return Array.from(names);
  }, [donations]);

  const myDonations = useMemo(
    () => donations.filter((d) => d.donorName === activeDonorName),
    [donations, activeDonorName],
  );

  const visibleDonations = useMemo(() => {
    const base = scopeFilter === 'mine' ? myDonations : donations;
    if (statusFilter === 'All') return base;
    return base.filter((d) => d.status === statusFilter);
  }, [donations, myDonations, scopeFilter, statusFilter]);

  const stats = useMemo(() => {
    const source = myDonations;
    return {
      total: source.length,
      available: source.filter((d) => d.status === DONATION_STATUSES.AVAILABLE).length,
      inProgress: source.filter((d) =>
        [
          DONATION_STATUSES.ACCEPTED,
          DONATION_STATUSES.ASSIGNED,
          DONATION_STATUSES.PICKED_UP,
        ].includes(d.status),
      ).length,
      delivered: source.filter((d) => d.status === DONATION_STATUSES.DELIVERED).length,
    };
  }, [myDonations]);

  const handleCreateOrEdit = (values) => {
    if (editingDonation) {
      const result = updateDonation(editingDonation.id, values);
      if (result.ok) {
        setFeedback({
          type: 'success',
          message: `Updated "${values.foodName}" successfully.`,
        });
        setEditingDonation(null);
        setActiveTab('my-donations');
      } else {
        setFeedback({ type: 'error', message: result.error });
      }
      return;
    }

    const created = createDonation({ ...values, donorName: activeDonorName });
    setFeedback({
      type: 'success',
      message: `Published "${created.foodName}" for nearby NGOs to review.`,
    });
    setActiveTab('my-donations');
    setScopeFilter('mine');
    setStatusFilter('All');
  };

  const handleStartEdit = (donation) => {
    setEditingDonation(donation);
    setActiveTab('create');
    setFeedback(null);
  };

  const handleCancelDonation = (donation) => {
    const result = cancelDonation(donation.id, 'Donor');
    if (result.ok) {
      setFeedback({
        type: 'success',
        message: `Cancelled "${donation.foodName}". It has been removed from NGO discovery.`,
      });
    } else {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  return (
    <div className="workspace-page">
      <section className="workspace-header" aria-labelledby="donor-page-title">
        <div className="workspace-header__top">
          <div>
            <p className="workspace-header__eyebrow">Food Donor Workspace</p>
            <h1 id="donor-page-title" className="workspace-header__title">
              Publish &amp; Track Surplus Food
            </h1>
            <p className="workspace-header__subtitle">
              Log surplus meals, bakery items, or produce with clear pickup windows and monitor
              handoffs from listing to delivery.
            </p>
          </div>

          <div className="workspace-header__controls">
            <div className="identity-switcher">
              <label htmlFor="active-donor-select">Active Donor</label>
              <select
                id="active-donor-select"
                value={activeDonorName}
                onChange={(e) => {
                  setActiveDonorName(e.target.value);
                  setEditingDonation(null);
                }}
              >
                {donorOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setEditingDonation(null);
                setActiveTab('create');
              }}
            >
              <PlusCircle size={18} aria-hidden="true" />
              <span>Create Donation</span>
            </button>
          </div>
        </div>

        <nav className="workspace-tabs" aria-label="Donor sections">
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'dashboard' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'create' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('create')}
          >
            {editingDonation ? 'Edit Donation' : 'Create Donation'}
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'my-donations' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('my-donations')}
          >
            <span>My Donations</span>
            <span className="workspace-tab__count">{myDonations.length}</span>
          </button>
        </nav>
      </section>

      <FeedbackBanner feedback={feedback} onDismiss={() => setFeedback(null)} />

      {activeTab === 'dashboard' ? (
        <>
          <section className="stat-grid" aria-label="Donor donation statistics">
            <StatCard
              label="Total Listed"
              value={stats.total}
              hint={`Listings created by ${activeDonorName}`}
              icon={UtensilsCrossed}
              tone="forest"
            />
            <StatCard
              label="Available Now"
              value={stats.available}
              hint="Open for NGO acceptance"
              icon={Clock}
              tone="orange"
            />
            <StatCard
              label="Pickup In Progress"
              value={stats.inProgress}
              hint="Accepted, assigned, or picked up"
              icon={Truck}
              tone="sage"
            />
            <StatCard
              label="Delivered"
              value={stats.delivered}
              hint="Completed redistributions"
              icon={CheckCircle2}
              tone="neutral"
            />
          </section>

          <section className="surface-panel" aria-labelledby="donor-recent-heading">
            <div className="surface-panel__header">
              <div>
                <h2 id="donor-recent-heading" className="surface-panel__title">
                  Recent Listings for {activeDonorName}
                </h2>
                <p className="surface-panel__subtitle">
                  Available listings can be edited or cancelled until an NGO accepts them.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => setActiveTab('my-donations')}
              >
                View All in My Donations
              </button>
            </div>

            {myDonations.length === 0 ? (
              <EmptyState
                icon={Package}
                title="No donations listed yet"
                description={`Create your first surplus food listing for ${activeDonorName} so nearby NGOs can claim it.`}
                actionLabel="Create Food Donation"
                onAction={() => setActiveTab('create')}
              />
            ) : (
              <div className="donor-cards-grid">
                {myDonations.slice(0, 4).map((donation) => {
                  const canModify = donation.status === DONATION_STATUSES.AVAILABLE;
                  return (
                    <article key={donation.id} className="donation-card">
                      <div className="donation-card__top">
                        <StatusPill tone="sage">{donation.category}</StatusPill>
                        <StatusPill tone={getStatusTone(donation.status)}>
                          {donation.status}
                        </StatusPill>
                      </div>

                      <h3 className="donation-card__title">{donation.foodName}</h3>
                      <p className="donation-card__meta">
                        <Package size={14} aria-hidden="true" />
                        <span>{donation.quantity}</span>
                      </p>
                      <p className="donation-card__meta">
                        <Clock size={14} aria-hidden="true" />
                        <span>
                          Expires {formatDateTime(donation.expiryTime)} (
                          {formatTimeRemaining(donation.expiryTime)})
                        </span>
                      </p>
                      <p className="donation-card__meta">
                        <MapPin size={14} aria-hidden="true" />
                        <span>{donation.pickupAddress}</span>
                      </p>

                      {donation.acceptedByNgoName ? (
                        <p className="donation-card__handoff">
                          Receiving NGO: <strong>{donation.acceptedByNgoName}</strong>
                          {donation.assignedVolunteerName
                            ? ` · Volunteer: ${donation.assignedVolunteerName}`
                            : ''}
                        </p>
                      ) : null}

                      <div className="donation-card__actions">
                        <button
                          type="button"
                          className="btn btn--secondary btn--sm"
                          onClick={() => setDetailDonation(donation)}
                        >
                          <Eye size={14} aria-hidden="true" />
                          <span>Details</span>
                        </button>
                        {canModify ? (
                          <>
                            <button
                              type="button"
                              className="btn btn--secondary btn--sm"
                              onClick={() => handleStartEdit(donation)}
                            >
                              <Edit3 size={14} aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              className="btn btn--danger btn--sm"
                              onClick={() => handleCancelDonation(donation)}
                            >
                              <XCircle size={14} aria-hidden="true" />
                              <span>Cancel</span>
                            </button>
                          </>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      ) : null}

      {activeTab === 'create' ? (
        <section className="surface-panel">
          <DonationForm
            key={editingDonation?.id || 'new'}
            initialDonation={editingDonation}
            donorName={activeDonorName}
            onSubmit={handleCreateOrEdit}
            onCancel={() => {
              setEditingDonation(null);
              setActiveTab('my-donations');
            }}
          />
        </section>
      ) : null}

      {activeTab === 'my-donations' ? (
        <section className="surface-panel" aria-labelledby="my-donations-heading">
          <div className="surface-panel__header">
            <div>
              <h2 id="my-donations-heading" className="surface-panel__title">
                My Donations &amp; Status Tracking
              </h2>
              <p className="surface-panel__subtitle">
                Track every listing from Available through NGO acceptance, volunteer pickup, and
                delivery.
              </p>
            </div>

            <div className="donor-filters">
              <div className="donor-scope-toggle" role="group" aria-label="Listing scope">
                <button
                  type="button"
                  className={`scope-btn ${scopeFilter === 'mine' ? 'is-active' : ''}`}
                  onClick={() => setScopeFilter('mine')}
                >
                  {activeDonorName}
                </button>
                <button
                  type="button"
                  className={`scope-btn ${scopeFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setScopeFilter('all')}
                >
                  All Donors
                </button>
              </div>
            </div>
          </div>

          <div className="status-filter-row" role="group" aria-label="Filter by donation status">
            {['All', ...Object.values(DONATION_STATUSES)].map((status) => (
              <button
                key={status}
                type="button"
                className={`filter-pill ${statusFilter === status ? 'is-active' : ''}`}
                aria-pressed={statusFilter === status}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>

          {visibleDonations.length === 0 ? (
            <EmptyState
              icon={UtensilsCrossed}
              title="No matching donations found"
              description="Try switching the status filter or create a new surplus food donation."
              actionLabel="Reset Status Filter"
              onAction={() => setStatusFilter('All')}
            />
          ) : (
            <div className="donor-cards-grid">
              {visibleDonations.map((donation) => {
                const canModify = donation.status === DONATION_STATUSES.AVAILABLE;
                return (
                  <article key={donation.id} className="donation-card">
                    <div className="donation-card__top">
                      <StatusPill tone="sage">{donation.category}</StatusPill>
                      <StatusPill tone={getStatusTone(donation.status)}>
                        {donation.status}
                      </StatusPill>
                    </div>

                    <h3 className="donation-card__title">{donation.foodName}</h3>
                    <p className="donation-card__donor-label">{donation.donorName}</p>
                    <p className="donation-card__meta">
                      <Package size={14} aria-hidden="true" />
                      <span>{donation.quantity}</span>
                    </p>
                    <p className="donation-card__meta">
                      <Clock size={14} aria-hidden="true" />
                      <span>
                        Prep: {formatDateTime(donation.preparationTime)} · Exp:{' '}
                        {formatDateTime(donation.expiryTime)}
                      </span>
                    </p>
                    <p className="donation-card__meta">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{donation.pickupAddress}</span>
                    </p>

                    {donation.acceptedByNgoName ? (
                      <p className="donation-card__handoff">
                        NGO: <strong>{donation.acceptedByNgoName}</strong>
                        {donation.assignedVolunteerName
                          ? ` · Courier: ${donation.assignedVolunteerName}`
                          : ' · Awaiting volunteer'}
                      </p>
                    ) : null}

                    <div className="donation-card__actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => setDetailDonation(donation)}
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>Details</span>
                      </button>

                      {canModify ? (
                        <>
                          <button
                            type="button"
                            className="btn btn--secondary btn--sm"
                            onClick={() => handleStartEdit(donation)}
                          >
                            <Edit3 size={14} aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn--danger btn--sm"
                            onClick={() => handleCancelDonation(donation)}
                          >
                            <XCircle size={14} aria-hidden="true" />
                            <span>Cancel</span>
                          </button>
                        </>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : null}

      <DonationDetailDialog
        donation={detailDonation}
        onClose={() => setDetailDonation(null)}
      />
    </div>
  );
}
