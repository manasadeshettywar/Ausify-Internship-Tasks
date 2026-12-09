import { useMemo, useState } from 'react';
import {
  Activity,
  Building2,
  CheckCircle2,
  Eye,
  HandHeart,
  Package,
  Plus,
  Search,
  Truck,
  XCircle,
} from 'lucide-react';
import { AdminCharts } from '../components/common/AdminCharts';
import { DonationDetailDialog } from '../components/common/DonationDetailDialog';
import { EmptyState } from '../components/common/EmptyState';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatCard } from '../components/common/StatCard';
import { StatusPill } from '../components/common/StatusPill';
import { DONATION_STATUSES } from '../data/initialPlatformData';
import { useSharePlate } from '../hooks/useSharePlate';
import { formatDateTime, getStatusTone } from '../utils/dateTime';
import './AdminDashboardPage.css';

export function AdminDashboardPage() {
  const {
    donations,
    ngos,
    volunteers,
    activityLog,
    assignVolunteerAdmin,
    cancelDonation,
    addNgo,
    toggleNgoStatus,
    addVolunteer,
    toggleVolunteerStatus,
  } = useSharePlate();

  const [activeTab, setActiveTab] = useState('overview');
  const [donationQuery, setDonationQuery] = useState('');
  const [donationStatusFilter, setDonationStatusFilter] = useState('All');
  const [detailDonation, setDetailDonation] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const [ngoForm, setNgoForm] = useState({
    name: '',
    area: '',
    address: '',
    contactPerson: '',
    phone: '',
    capacity: '',
  });
  const [ngoError, setNgoError] = useState('');

  const [volForm, setVolForm] = useState({
    name: '',
    area: '',
    vehicle: '',
    phone: '',
  });
  const [volError, setVolError] = useState('');

  const metrics = useMemo(() => {
    const total = donations.length;
    const available = donations.filter((d) => d.status === DONATION_STATUSES.AVAILABLE).length;
    const accepted = donations.filter((d) =>
      [
        DONATION_STATUSES.ACCEPTED,
        DONATION_STATUSES.ASSIGNED,
        DONATION_STATUSES.PICKED_UP,
      ].includes(d.status),
    ).length;
    const delivered = donations.filter((d) => d.status === DONATION_STATUSES.DELIVERED).length;
    return { total, available, accepted, delivered };
  }, [donations]);

  const filteredDonations = useMemo(() => {
    const q = donationQuery.trim().toLowerCase();
    return donations.filter((d) => {
      const matchesStatus =
        donationStatusFilter === 'All' || d.status === donationStatusFilter;
      const matchesQuery =
        !q ||
        d.foodName.toLowerCase().includes(q) ||
        d.donorName.toLowerCase().includes(q) ||
        (d.acceptedByNgoName || '').toLowerCase().includes(q) ||
        d.locationArea.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [donations, donationQuery, donationStatusFilter]);

  const activeVolunteers = useMemo(
    () => volunteers.filter((v) => v.status === 'Active'),
    [volunteers],
  );

  const handleAssignVolunteer = (donationId, volunteerId) => {
    if (!volunteerId) return;
    const result = assignVolunteerAdmin(donationId, volunteerId);
    if (result.ok) {
      setFeedback({ type: 'success', message: 'Volunteer assignment updated.' });
    } else {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  const handleAdminCancel = (donation) => {
    const result = cancelDonation(donation.id, 'Admin');
    if (result.ok) {
      setFeedback({
        type: 'success',
        message: `Donation "${donation.foodName}" marked as Cancelled.`,
      });
    } else {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  const handleAddNgo = (event) => {
    event.preventDefault();
    if (
      ngoForm.name.trim().length < 3 ||
      ngoForm.area.trim().length < 2 ||
      ngoForm.address.trim().length < 6 ||
      ngoForm.contactPerson.trim().length < 2
    ) {
      setNgoError('Please complete NGO name, neighborhood area, address, and contact person.');
      return;
    }
    setNgoError('');
    const created = addNgo(ngoForm);
    setNgoForm({ name: '', area: '', address: '', contactPerson: '', phone: '', capacity: '' });
    setFeedback({ type: 'success', message: `Added NGO partner "${created.name}".` });
  };

  const handleAddVolunteer = (event) => {
    event.preventDefault();
    if (
      volForm.name.trim().length < 2 ||
      volForm.area.trim().length < 2 ||
      volForm.vehicle.trim().length < 2
    ) {
      setVolError('Please enter volunteer name, coverage area, and vehicle type.');
      return;
    }
    setVolError('');
    const created = addVolunteer(volForm);
    setVolForm({ name: '', area: '', vehicle: '', phone: '' });
    setFeedback({ type: 'success', message: `Added volunteer courier "${created.name}".` });
  };

  return (
    <div className="workspace-page">
      <section className="workspace-header" aria-labelledby="admin-page-title">
        <div className="workspace-header__top">
          <div>
            <p className="workspace-header__eyebrow">Administrator Workspace</p>
            <h1 id="admin-page-title" className="workspace-header__title">
              Platform Operations &amp; Oversight
            </h1>
            <p className="workspace-header__subtitle">
              Monitor surplus food flow across donors, NGOs, and volunteers, manage partner
              directories, and track platform-wide activity.
            </p>
          </div>
        </div>

        <nav className="workspace-tabs" aria-label="Admin sections">
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'overview' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'donations' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('donations')}
          >
            <span>Donations</span>
            <span className="workspace-tab__count">{donations.length}</span>
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'ngos' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('ngos')}
          >
            <span>NGOs</span>
            <span className="workspace-tab__count">{ngos.length}</span>
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'volunteers' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('volunteers')}
          >
            <span>Volunteers</span>
            <span className="workspace-tab__count">{volunteers.length}</span>
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'activity' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('activity')}
          >
            <span>Activity Log</span>
            <span className="workspace-tab__count">{activityLog.length}</span>
          </button>
        </nav>
      </section>

      <FeedbackBanner feedback={feedback} onDismiss={() => setFeedback(null)} />

      <section className="stat-grid" aria-label="Platform overview metrics">
        <StatCard
          label="Total Donations"
          value={metrics.total}
          hint="All recorded food batches"
          icon={Package}
          tone="forest"
        />
        <StatCard
          label="Available"
          value={metrics.available}
          hint="Open for NGO acceptance"
          icon={HandHeart}
          tone="sage"
        />
        <StatCard
          label="Accepted Pipeline"
          value={metrics.accepted}
          hint="Accepted, assigned & in transit"
          icon={Truck}
          tone="orange"
        />
        <StatCard
          label="Completed Deliveries"
          value={metrics.delivered}
          hint="Delivered to NGOs"
          icon={CheckCircle2}
          tone="neutral"
        />
      </section>

      {activeTab === 'overview' ? (
        <>
          <AdminCharts donations={donations} />

          <section className="surface-panel" aria-labelledby="recent-activity-heading">
            <div className="surface-panel__header">
              <div>
                <h2 id="recent-activity-heading" className="surface-panel__title">
                  Recent Platform Activity
                </h2>
                <p className="surface-panel__subtitle">
                  Latest actions recorded across Donor, NGO, Volunteer, and Admin workflows
                </p>
              </div>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => setActiveTab('activity')}
              >
                View Full Activity Log
              </button>
            </div>

            <ul className="activity-feed">
              {activityLog.slice(0, 6).map((entry) => (
                <li key={entry.id} className="activity-feed__item">
                  <StatusPill tone={entry.tone}>{entry.actorRole}</StatusPill>
                  <div className="activity-feed__body">
                    <strong>{entry.actorName}</strong> — {entry.action}
                  </div>
                  <time className="activity-feed__time">{formatDateTime(entry.timestamp)}</time>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : null}

      {activeTab === 'donations' ? (
        <section className="surface-panel" aria-labelledby="admin-donations-heading">
          <div className="surface-panel__header">
            <div>
              <h2 id="admin-donations-heading" className="surface-panel__title">
                Manage Donation Records
              </h2>
              <p className="surface-panel__subtitle">
                Inspect records, assign volunteers to accepted batches, or cancel stale listings.
              </p>
            </div>
          </div>

          <search className="admin-filter-row" aria-label="Filter donation records">
            <div className="field">
              <label htmlFor="admin-donation-search" className="field__label">
                Search Donations
              </label>
              <div className="search-input-wrap">
                <Search size={16} className="search-input-wrap__icon" aria-hidden="true" />
                <input
                  id="admin-donation-search"
                  type="search"
                  className="field__control search-input-wrap__control"
                  value={donationQuery}
                  onChange={(e) => setDonationQuery(e.target.value)}
                  placeholder="Search food, donor, NGO, or area..."
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="admin-status-filter" className="field__label">
                Status
              </label>
              <select
                id="admin-status-filter"
                className="field__control"
                value={donationStatusFilter}
                onChange={(e) => setDonationStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {Object.values(DONATION_STATUSES).map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </search>

          {filteredDonations.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No matching donation records"
              description="Clear your search query or select a different status filter."
              actionLabel="Reset Filters"
              onAction={() => {
                setDonationQuery('');
                setDonationStatusFilter('All');
              }}
            />
          ) : (
            <div className="table-region" tabIndex={0} role="region" aria-label="Donation records">
              <table className="data-table data-table--stack">
                <thead>
                  <tr>
                    <th>Food Batch</th>
                    <th>Donor &amp; Area</th>
                    <th>NGO Partner</th>
                    <th>Volunteer Dispatch</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDonations.map((item) => {
                    const canAssign =
                      item.status === DONATION_STATUSES.ACCEPTED ||
                      item.status === DONATION_STATUSES.ASSIGNED;
                    const canCancel =
                      item.status !== DONATION_STATUSES.DELIVERED &&
                      item.status !== DONATION_STATUSES.CANCELLED;

                    return (
                      <tr key={item.id}>
                        <th>
                          <div>{item.foodName}</div>
                          <div className="table-subtext">
                            {item.category} · {item.quantity}
                          </div>
                        </th>
                        <td data-label="Donor">
                          <div>{item.donorName}</div>
                          <div className="table-subtext">{item.locationArea}</div>
                        </td>
                        <td data-label="NGO">{item.acceptedByNgoName || 'Unclaimed'}</td>
                        <td data-label="Volunteer">
                          {canAssign ? (
                            <select
                              aria-label={`Assign volunteer for ${item.foodName}`}
                              className="inline-select"
                              value={item.assignedVolunteerId || ''}
                              onChange={(e) => handleAssignVolunteer(item.id, e.target.value)}
                            >
                              <option value="">Select volunteer...</option>
                              {activeVolunteers.map((vol) => (
                                <option key={vol.id} value={vol.id}>
                                  {vol.name}
                                </option>
                              ))}
                            </select>
                          ) : (
                            item.assignedVolunteerName || '—'
                          )}
                        </td>
                        <td data-label="Status">
                          <StatusPill tone={getStatusTone(item.status)}>{item.status}</StatusPill>
                        </td>
                        <td data-label="Actions">
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn--secondary btn--sm"
                              onClick={() => setDetailDonation(item)}
                            >
                              <Eye size={14} aria-hidden="true" />
                              <span>View</span>
                            </button>
                            {canCancel ? (
                              <button
                                type="button"
                                className="btn btn--danger btn--sm"
                                onClick={() => handleAdminCancel(item)}
                              >
                                <XCircle size={14} aria-hidden="true" />
                                <span>Cancel</span>
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : null}

      {activeTab === 'ngos' ? (
        <div className="admin-split">
          <section className="surface-panel" aria-labelledby="manage-ngos-heading">
            <div className="surface-panel__header">
              <div>
                <h2 id="manage-ngos-heading" className="surface-panel__title">
                  Registered NGOs
                </h2>
                <p className="surface-panel__subtitle">
                  Verify or pause partner organizations authorized to claim donations.
                </p>
              </div>
            </div>

            <div className="table-region" tabIndex={0} role="region" aria-label="NGO directory">
              <table className="data-table data-table--stack">
                <thead>
                  <tr>
                    <th>Organization</th>
                    <th>Contact</th>
                    <th>Capacity</th>
                    <th>Claimed</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {ngos.map((ngo) => (
                    <tr key={ngo.id}>
                      <th>
                        <div>{ngo.name}</div>
                        <div className="table-subtext">{ngo.area}</div>
                      </th>
                      <td data-label="Contact">
                        <div>{ngo.contactPerson}</div>
                        <div className="table-subtext">{ngo.phone}</div>
                      </td>
                      <td data-label="Capacity">{ngo.capacity}</td>
                      <td data-label="Claimed">{ngo.totalAccepted}</td>
                      <td data-label="Status">
                        <StatusPill tone={ngo.status === 'Verified' ? 'forest' : 'neutral'}>
                          {ngo.status}
                        </StatusPill>
                      </td>
                      <td data-label="Action">
                        <button
                          type="button"
                          className="btn btn--secondary btn--sm"
                          onClick={() => toggleNgoStatus(ngo.id)}
                        >
                          {ngo.status === 'Verified' ? 'Pause' : 'Verify'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="surface-panel" aria-labelledby="add-ngo-heading">
            <h2 id="add-ngo-heading" className="surface-panel__title">
              Register NGO Partner
            </h2>
            <form className="compact-form" onSubmit={handleAddNgo} noValidate>
              {ngoError ? <p className="field__error">{ngoError}</p> : null}
              <div className="field">
                <label htmlFor="ngo-name" className="field__label">
                  Organization Name *
                </label>
                <input
                  id="ngo-name"
                  className="field__control"
                  value={ngoForm.name}
                  onChange={(e) => setNgoForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g., Sahayata Community Pantry"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="ngo-area" className="field__label">
                  Neighborhood Area *
                </label>
                <input
                  id="ngo-area"
                  className="field__control"
                  value={ngoForm.area}
                  onChange={(e) => setNgoForm((p) => ({ ...p, area: e.target.value }))}
                  placeholder="e.g., Indiranagar"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="ngo-address" className="field__label">
                  Drop-off Address *
                </label>
                <input
                  id="ngo-address"
                  className="field__control"
                  value={ngoForm.address}
                  onChange={(e) => setNgoForm((p) => ({ ...p, address: e.target.value }))}
                  placeholder="Full street address"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="ngo-contact" className="field__label">
                  Coordinator Name *
                </label>
                <input
                  id="ngo-contact"
                  className="field__control"
                  value={ngoForm.contactPerson}
                  onChange={(e) => setNgoForm((p) => ({ ...p, contactPerson: e.target.value }))}
                  placeholder="Primary coordinator"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="ngo-phone" className="field__label">
                  Phone
                </label>
                <input
                  id="ngo-phone"
                  className="field__control"
                  value={ngoForm.phone}
                  onChange={(e) => setNgoForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 98..."
                />
              </div>
              <div className="field">
                <label htmlFor="ngo-capacity" className="field__label">
                  Daily Capacity
                </label>
                <input
                  id="ngo-capacity"
                  className="field__control"
                  value={ngoForm.capacity}
                  onChange={(e) => setNgoForm((p) => ({ ...p, capacity: e.target.value }))}
                  placeholder="e.g., 100 meals/day"
                />
              </div>
              <button type="submit" className="btn btn--primary">
                <Plus size={16} aria-hidden="true" />
                <span>Add NGO Partner</span>
              </button>
            </form>
          </section>
        </div>
      ) : null}

      {activeTab === 'volunteers' ? (
        <div className="admin-split">
          <section className="surface-panel" aria-labelledby="manage-volunteers-heading">
            <div className="surface-panel__header">
              <div>
                <h2 id="manage-volunteers-heading" className="surface-panel__title">
                  Volunteer Couriers
                </h2>
                <p className="surface-panel__subtitle">
                  Manage active last-mile volunteers and toggle shift availability.
                </p>
              </div>
            </div>

            <div className="table-region" tabIndex={0} role="region" aria-label="Volunteer directory">
              <table className="data-table data-table--stack">
                <thead>
                  <tr>
                    <th>Volunteer</th>
                    <th>Vehicle &amp; Phone</th>
                    <th>Completed</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {volunteers.map((vol) => (
                    <tr key={vol.id}>
                      <th>
                        <div>{vol.name}</div>
                        <div className="table-subtext">{vol.area}</div>
                      </th>
                      <td data-label="Vehicle">
                        <div>{vol.vehicle}</div>
                        <div className="table-subtext">{vol.phone}</div>
                      </td>
                      <td data-label="Completed">{vol.completedCount}</td>
                      <td data-label="Status">
                        <StatusPill tone={vol.status === 'Active' ? 'forest' : 'neutral'}>
                          {vol.status}
                        </StatusPill>
                      </td>
                      <td data-label="Action">
                        <button
                          type="button"
                          className="btn btn--secondary btn--sm"
                          onClick={() => toggleVolunteerStatus(vol.id)}
                        >
                          {vol.status === 'Active' ? 'Set Offline' : 'Set Active'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="surface-panel" aria-labelledby="add-volunteer-heading">
            <h2 id="add-volunteer-heading" className="surface-panel__title">
              Onboard Volunteer
            </h2>
            <form className="compact-form" onSubmit={handleAddVolunteer} noValidate>
              {volError ? <p className="field__error">{volError}</p> : null}
              <div className="field">
                <label htmlFor="vol-name" className="field__label">
                  Full Name *
                </label>
                <input
                  id="vol-name"
                  className="field__control"
                  value={volForm.name}
                  onChange={(e) => setVolForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g., Rohan Verma"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="vol-area" className="field__label">
                  Coverage Area *
                </label>
                <input
                  id="vol-area"
                  className="field__control"
                  value={volForm.area}
                  onChange={(e) => setVolForm((p) => ({ ...p, area: e.target.value }))}
                  placeholder="e.g., Indiranagar & Domlur"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="vol-vehicle" className="field__label">
                  Vehicle / Transport *
                </label>
                <input
                  id="vol-vehicle"
                  className="field__control"
                  value={volForm.vehicle}
                  onChange={(e) => setVolForm((p) => ({ ...p, vehicle: e.target.value }))}
                  placeholder="e.g., Compact Hatchback"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="vol-phone" className="field__label">
                  Phone
                </label>
                <input
                  id="vol-phone"
                  className="field__control"
                  value={volForm.phone}
                  onChange={(e) => setVolForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 98..."
                />
              </div>
              <button type="submit" className="btn btn--primary">
                <Plus size={16} aria-hidden="true" />
                <span>Add Volunteer</span>
              </button>
            </form>
          </section>
        </div>
      ) : null}

      {activeTab === 'activity' ? (
        <section className="surface-panel" aria-labelledby="full-activity-heading">
          <div className="surface-panel__header">
            <div>
              <h2 id="full-activity-heading" className="surface-panel__title">
                Platform Activity Log
              </h2>
              <p className="surface-panel__subtitle">
                Chronological audit stream of listings, claims, pickups, deliveries, and directory
                updates.
              </p>
            </div>
            <span className="chart-total">
              <Activity size={14} aria-hidden="true" /> {activityLog.length} events
            </span>
          </div>

          {activityLog.length === 0 ? (
            <EmptyState
              icon={Building2}
              title="No activity recorded yet"
              description="Actions performed across Donor, NGO, Volunteer, and Admin views appear here."
            />
          ) : (
            <ul className="activity-feed">
              {activityLog.map((entry) => (
                <li key={entry.id} className="activity-feed__item">
                  <StatusPill tone={entry.tone}>{entry.actorRole}</StatusPill>
                  <div className="activity-feed__body">
                    <strong>{entry.actorName}</strong> — {entry.action}
                  </div>
                  <time className="activity-feed__time">{formatDateTime(entry.timestamp)}</time>
                </li>
              ))}
            </ul>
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
