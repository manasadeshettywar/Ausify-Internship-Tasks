import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Eye,
  MapPin,
  Navigation,
  Package,
  Truck,
} from 'lucide-react';
import { DonationDetailDialog } from '../components/common/DonationDetailDialog';
import { EmptyState } from '../components/common/EmptyState';
import { FeedbackBanner } from '../components/common/FeedbackBanner';
import { StatCard } from '../components/common/StatCard';
import { StatusPill } from '../components/common/StatusPill';
import { DONATION_STATUSES } from '../data/initialPlatformData';
import { useSharePlate } from '../hooks/useSharePlate';
import { formatDateTime, formatTimeRemaining, getStatusTone } from '../utils/dateTime';
import './VolunteerDashboardPage.css';

const TASK_STEPS = [
  DONATION_STATUSES.ASSIGNED,
  DONATION_STATUSES.PICKED_UP,
  DONATION_STATUSES.DELIVERED,
];

export function VolunteerDashboardPage() {
  const {
    donations,
    volunteers,
    activeVolunteerId,
    setActiveVolunteerId,
    claimPickupTask,
    updateTaskStatus,
  } = useSharePlate();

  const [activeTab, setActiveTab] = useState('active');
  const [taskScope, setTaskScope] = useState('mine');
  const [detailDonation, setDetailDonation] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const activeVolunteer =
    volunteers.find((v) => v.id === activeVolunteerId) || volunteers[0];

  const openUnassignedTasks = useMemo(
    () => donations.filter((d) => d.status === DONATION_STATUSES.ACCEPTED),
    [donations],
  );

  const allActiveAssignedTasks = useMemo(
    () =>
      donations.filter((d) =>
        [DONATION_STATUSES.ASSIGNED, DONATION_STATUSES.PICKED_UP].includes(d.status),
      ),
    [donations],
  );

  const myActiveTasks = useMemo(
    () =>
      allActiveAssignedTasks.filter((d) => d.assignedVolunteerId === activeVolunteer?.id),
    [allActiveAssignedTasks, activeVolunteer],
  );

  const allCompletedTasks = useMemo(
    () => donations.filter((d) => d.status === DONATION_STATUSES.DELIVERED),
    [donations],
  );

  const myCompletedTasks = useMemo(
    () => allCompletedTasks.filter((d) => d.assignedVolunteerId === activeVolunteer?.id),
    [allCompletedTasks, activeVolunteer],
  );

  const visibleActiveTasks =
    taskScope === 'mine' ? myActiveTasks : allActiveAssignedTasks;
  const visibleCompletedTasks =
    taskScope === 'mine' ? myCompletedTasks : allCompletedTasks;

  const handleClaim = (donation) => {
    if (!activeVolunteer || activeVolunteer.status !== 'Active') {
      setFeedback({
        type: 'error',
        message: 'Selected volunteer is currently Offline. Switch to an Active volunteer.',
      });
      return;
    }

    const result = claimPickupTask(donation.id, activeVolunteer.id);
    if (result.ok) {
      setFeedback({
        type: 'success',
        message: `Assigned pickup "${donation.foodName}" to ${activeVolunteer.name}.`,
      });
    } else {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  const handleProgress = (donation, nextStatus) => {
    const result = updateTaskStatus(donation.id, nextStatus, 'Volunteer');
    if (result.ok) {
      setFeedback({
        type: 'success',
        message:
          nextStatus === DONATION_STATUSES.DELIVERED
            ? `Marked "${donation.foodName}" as Delivered to ${donation.acceptedByNgoName}.`
            : `Marked "${donation.foodName}" as Picked Up from ${donation.donorName}.`,
      });
    } else {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  return (
    <div className="workspace-page">
      <section className="workspace-header" aria-labelledby="volunteer-page-title">
        <div className="workspace-header__top">
          <div>
            <p className="workspace-header__eyebrow">Volunteer Courier Workspace</p>
            <h1 id="volunteer-page-title" className="workspace-header__title">
              Pickup &amp; Delivery Coordination
            </h1>
            <p className="workspace-header__subtitle">
              Review assigned pickup routes, claim awaiting NGO requests, and update handoff
              progress from Assigned to Picked Up and Delivered.
            </p>
          </div>

          <div className="workspace-header__controls">
            <div className="identity-switcher">
              <label htmlFor="active-volunteer-select">Active Volunteer</label>
              <select
                id="active-volunteer-select"
                value={activeVolunteer?.id || ''}
                onChange={(e) => setActiveVolunteerId(e.target.value)}
              >
                {volunteers.map((vol) => (
                  <option key={vol.id} value={vol.id}>
                    {vol.name} ({vol.status})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <nav className="workspace-tabs" aria-label="Volunteer sections">
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'active' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('active')}
          >
            <span>Pickup Tasks</span>
            <span className="workspace-tab__count">
              {visibleActiveTasks.length + openUnassignedTasks.length}
            </span>
          </button>
          <button
            type="button"
            className={`workspace-tab ${activeTab === 'completed' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('completed')}
          >
            <span>Completed Tasks</span>
            <span className="workspace-tab__count">{visibleCompletedTasks.length}</span>
          </button>
        </nav>
      </section>

      <FeedbackBanner feedback={feedback} onDismiss={() => setFeedback(null)} />

      <section className="stat-grid" aria-label="Volunteer task statistics">
        <StatCard
          label="Assigned to You"
          value={myActiveTasks.filter((d) => d.status === DONATION_STATUSES.ASSIGNED).length}
          hint="Ready for kitchen pickup"
          icon={ClipboardList}
          tone="orange"
        />
        <StatCard
          label="Picked Up"
          value={myActiveTasks.filter((d) => d.status === DONATION_STATUSES.PICKED_UP).length}
          hint="En route to NGO drop-off"
          icon={Truck}
          tone="forest"
        />
        <StatCard
          label="Open to Claim"
          value={openUnassignedTasks.length}
          hint="Accepted by NGOs, needing courier"
          icon={Navigation}
          tone="sage"
        />
        <StatCard
          label="Completed"
          value={myCompletedTasks.length}
          hint={`Delivered by ${activeVolunteer?.name || 'courier'}`}
          icon={CheckCircle2}
          tone="neutral"
        />
      </section>

      {activeTab === 'active' ? (
        <div className="volunteer-sections">
          <section className="surface-panel" aria-labelledby="assigned-tasks-heading">
            <div className="surface-panel__header">
              <div>
                <h2 id="assigned-tasks-heading" className="surface-panel__title">
                  Assigned &amp; In-Progress Tasks
                </h2>
                <p className="surface-panel__subtitle">
                  Verify pickup and drop-off addresses, then advance each task step by step.
                </p>
              </div>

              <div className="donor-scope-toggle" role="group" aria-label="Task scope">
                <button
                  type="button"
                  className={`scope-btn ${taskScope === 'mine' ? 'is-active' : ''}`}
                  onClick={() => setTaskScope('mine')}
                >
                  {activeVolunteer?.name || 'My Tasks'}
                </button>
                <button
                  type="button"
                  className={`scope-btn ${taskScope === 'all' ? 'is-active' : ''}`}
                  onClick={() => setTaskScope('all')}
                >
                  All Active Tasks
                </button>
              </div>
            </div>

            {visibleActiveTasks.length === 0 ? (
              <EmptyState
                icon={Truck}
                title="No assigned pickup tasks right now"
                description="Claim an awaiting NGO request below or check all active tasks across the network."
                actionLabel={taskScope === 'mine' ? 'Show All Active Tasks' : undefined}
                onAction={taskScope === 'mine' ? () => setTaskScope('all') : undefined}
              />
            ) : (
              <div className="task-cards-grid">
                {visibleActiveTasks.map((task) => {
                  const stepIndex = TASK_STEPS.indexOf(task.status);
                  const isAssigned = task.status === DONATION_STATUSES.ASSIGNED;
                  const isPickedUp = task.status === DONATION_STATUSES.PICKED_UP;

                  return (
                    <article key={task.id} className="task-card">
                      <div className="task-card__top">
                        <StatusPill tone="sage">{task.category}</StatusPill>
                        <StatusPill tone={getStatusTone(task.status)}>{task.status}</StatusPill>
                      </div>

                      <div>
                        <h3 className="task-card__title">{task.foodName}</h3>
                        <p className="task-card__quantity">
                          <Package size={14} aria-hidden="true" />
                          <span>{task.quantity}</span>
                          {task.assignedVolunteerName ? (
                            <span className="task-card__courier">
                              · Courier: {task.assignedVolunteerName}
                            </span>
                          ) : null}
                        </p>
                      </div>

                      <div className="route-box">
                        <div className="route-box__stop">
                          <span className="route-box__tag">Pickup From</span>
                          <strong>{task.donorName}</strong>
                          <span>
                            <MapPin size={13} aria-hidden="true" />
                            {task.pickupAddress}
                          </span>
                        </div>

                        <div className="route-box__divider" aria-hidden="true">
                          <ArrowRight size={15} />
                        </div>

                        <div className="route-box__stop">
                          <span className="route-box__tag">Deliver To</span>
                          <strong>{task.acceptedByNgoName || 'NGO Partner'}</strong>
                          <span>
                            <MapPin size={13} aria-hidden="true" />
                            {task.deliveryAddress || 'Address provided upon confirmation'}
                          </span>
                        </div>
                      </div>

                      <p className="task-card__window">
                        <Clock size={14} aria-hidden="true" />
                        <span>
                          Window ends {formatDateTime(task.expiryTime)} (
                          {formatTimeRemaining(task.expiryTime)})
                        </span>
                      </p>

                      <ol className="step-tracker" aria-label="Delivery progress">
                        {TASK_STEPS.map((step, idx) => (
                          <li
                            key={step}
                            className={`step-tracker__item ${
                              idx <= stepIndex ? 'is-complete' : ''
                            } ${idx === stepIndex ? 'is-current' : ''}`}
                          >
                            <span className="step-tracker__dot" aria-hidden="true" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>

                      <div className="task-card__actions">
                        <button
                          type="button"
                          className="btn btn--secondary btn--sm"
                          onClick={() => setDetailDonation(task)}
                        >
                          <Eye size={14} aria-hidden="true" />
                          <span>Details</span>
                        </button>

                        {isAssigned ? (
                          <button
                            type="button"
                            className="btn btn--accent btn--sm"
                            onClick={() => handleProgress(task, DONATION_STATUSES.PICKED_UP)}
                          >
                            Mark Picked Up
                          </button>
                        ) : null}

                        {isPickedUp ? (
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() => handleProgress(task, DONATION_STATUSES.DELIVERED)}
                          >
                            <CheckCircle2 size={14} aria-hidden="true" />
                            <span>Mark Delivered</span>
                          </button>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <section className="surface-panel" aria-labelledby="open-tasks-heading">
            <div className="surface-panel__header">
              <div>
                <h2 id="open-tasks-heading" className="surface-panel__title">
                  Available Tasks Awaiting Courier
                </h2>
                <p className="surface-panel__subtitle">
                  Donations accepted by NGOs that still need a volunteer pickup assignment.
                </p>
              </div>
            </div>

            {openUnassignedTasks.length === 0 ? (
              <EmptyState
                icon={CheckCircle2}
                title="All accepted donations are assigned"
                description="There are no unassigned NGO requests waiting for a volunteer right now."
              />
            ) : (
              <div className="task-cards-grid">
                {openUnassignedTasks.map((task) => (
                  <article key={task.id} className="task-card">
                    <div className="task-card__top">
                      <StatusPill tone="sage">{task.category}</StatusPill>
                      <StatusPill tone="orange">{formatTimeRemaining(task.expiryTime)}</StatusPill>
                    </div>
                    <h3 className="task-card__title">{task.foodName}</h3>
                    <p className="task-card__quantity">
                      <Package size={14} aria-hidden="true" />
                      <span>{task.quantity}</span>
                    </p>
                    <div className="route-box">
                      <div className="route-box__stop">
                        <span className="route-box__tag">Pickup From</span>
                        <strong>{task.donorName}</strong>
                        <span>{task.pickupAddress}</span>
                      </div>
                      <div className="route-box__divider" aria-hidden="true">
                        <ArrowRight size={15} />
                      </div>
                      <div className="route-box__stop">
                        <span className="route-box__tag">Deliver To</span>
                        <strong>{task.acceptedByNgoName}</strong>
                        <span>{task.deliveryAddress}</span>
                      </div>
                    </div>

                    <div className="task-card__actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => setDetailDonation(task)}
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>Details</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => handleClaim(task)}
                      >
                        Accept Pickup Task
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : (
        <section className="surface-panel" aria-labelledby="completed-tasks-heading">
          <div className="surface-panel__header">
            <div>
              <h2 id="completed-tasks-heading" className="surface-panel__title">
                Completed Deliveries
              </h2>
              <p className="surface-panel__subtitle">
                Verified handoffs completed from donor kitchens to NGO drop-off points.
              </p>
            </div>

            <div className="donor-scope-toggle" role="group" aria-label="Completed task scope">
              <button
                type="button"
                className={`scope-btn ${taskScope === 'mine' ? 'is-active' : ''}`}
                onClick={() => setTaskScope('mine')}
              >
                {activeVolunteer?.name || 'My Completed'}
              </button>
              <button
                type="button"
                className={`scope-btn ${taskScope === 'all' ? 'is-active' : ''}`}
                onClick={() => setTaskScope('all')}
              >
                All Completed
              </button>
            </div>
          </div>

          {visibleCompletedTasks.length === 0 ? (
            <EmptyState
              icon={CheckCircle2}
              title="No completed tasks for this selection"
              description="Complete an active pickup task to record a delivered donation here."
              actionLabel="View Pickup Tasks"
              onAction={() => setActiveTab('active')}
            />
          ) : (
            <div className="table-region" tabIndex={0} role="region" aria-label="Completed deliveries">
              <table className="data-table data-table--stack">
                <thead>
                  <tr>
                    <th>Food Batch</th>
                    <th>Donor Pickup</th>
                    <th>NGO Drop-off</th>
                    <th>Volunteer</th>
                    <th>Updated</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleCompletedTasks.map((task) => (
                    <tr key={task.id}>
                      <th>
                        <div>{task.foodName}</div>
                        <div className="table-subtext">{task.quantity}</div>
                      </th>
                      <td data-label="Donor">{task.donorName}</td>
                      <td data-label="NGO">{task.acceptedByNgoName || '—'}</td>
                      <td data-label="Volunteer">{task.assignedVolunteerName || '—'}</td>
                      <td data-label="Updated">{formatDateTime(task.updatedAt)}</td>
                      <td data-label="Status">
                        <StatusPill tone="sage">{task.status}</StatusPill>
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
      />
    </div>
  );
}
