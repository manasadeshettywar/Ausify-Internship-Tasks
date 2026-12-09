import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Package,
  ShieldCheck,
  Sprout,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { StatusPill } from '../components/common/StatusPill';
import { DONATION_STATUSES } from '../data/initialPlatformData';
import {
  DESIGN_SYSTEM_SWATCHES,
  LIFECYCLE_STAGES,
  USER_ROLES,
} from '../data/platformBlueprint';
import { useRolePreview } from '../hooks/useRolePreview';
import { useSharePlate } from '../hooks/useSharePlate';
import './LandingEntryPage.css';

const ROLE_ICONS = {
  donor: UtensilsCrossed,
  ngo: Building2,
  volunteer: Truck,
  admin: ShieldCheck,
};

export function LandingEntryPage() {
  const { selectedRoleId, setSelectedRoleId, selectedRole } = useRolePreview();
  const { donations, ngos, volunteers } = useSharePlate();

  const summary = useMemo(() => {
    const available = donations.filter((d) => d.status === DONATION_STATUSES.AVAILABLE).length;
    const activePickups = donations.filter((d) =>
      [
        DONATION_STATUSES.ACCEPTED,
        DONATION_STATUSES.ASSIGNED,
        DONATION_STATUSES.PICKED_UP,
      ].includes(d.status),
    ).length;
    const delivered = donations.filter((d) => d.status === DONATION_STATUSES.DELIVERED).length;
    const verifiedNgos = ngos.filter((n) => n.status === 'Verified').length;
    const activeVols = volunteers.filter((v) => v.status === 'Active').length;
    return { available, activePickups, delivered, verifiedNgos, activeVols };
  }, [donations, ngos, volunteers]);

  return (
    <div className="landing-entry">
      <section className="hero-panel" aria-labelledby="hero-heading">
        <div className="hero-panel__content">
          <div className="hero-panel__eyebrow">
            <StatusPill tone="sage">
              <Sprout size={14} aria-hidden="true" />
              <span>SharePlate Redistribution Network</span>
            </StatusPill>
          </div>

          <h1 id="hero-heading" className="hero-panel__title">
            Coordinating surplus edible food from local kitchens to community tables.
          </h1>

          <p className="hero-panel__lead">
            SharePlate connects food donors, NGOs, volunteer couriers, and administrators around
            clear pickup windows, transparent handling details, and coordinated handoff tracking.
          </p>

          <div className="hero-panel__actions">
            <Link to={selectedRole.route} className="btn btn--primary">
              <span>Open {selectedRole.label} Workspace</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="#roles-section" className="btn btn--secondary">
              Explore All 4 Workspaces
            </a>
          </div>

          <div className="hero-panel__quick-switch" role="group" aria-label="Quick role focus">
            <span className="hero-panel__switch-label">Focused role:</span>
            <div className="hero-panel__switch-pills">
              {USER_ROLES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  className={`role-chip ${selectedRoleId === role.id ? 'is-active' : ''}`}
                  aria-pressed={selectedRoleId === role.id}
                  onClick={() => setSelectedRoleId(role.id)}
                >
                  {role.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="hero-panel__summary" aria-label="Focused role overview">
          <div className="summary-card">
            <div className="summary-card__header">
              <span className="summary-card__kicker">Role Workspace</span>
              <StatusPill tone="orange">Active Module</StatusPill>
            </div>
            <h2 className="summary-card__role">{selectedRole.label}</h2>
            <p className="summary-card__audience">{selectedRole.audience}</p>
            <p className="summary-card__desc">{selectedRole.summary}</p>

            <div className="summary-card__palette">
              <span className="summary-card__palette-title">Design System Palette</span>
              <ul className="swatch-row">
                {DESIGN_SYSTEM_SWATCHES.map((swatch) => (
                  <li key={swatch.name} className="swatch-item">
                    <span
                      className="swatch-item__dot"
                      style={{ '--swatch-color': swatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="swatch-item__label">{swatch.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </section>

      <section className="stat-grid" aria-label="Current platform snapshot">
        <StatCard
          label="Available Surplus"
          value={summary.available}
          hint="Ready for NGO claim"
          icon={Package}
          tone="forest"
        />
        <StatCard
          label="Active Pickups"
          value={summary.activePickups}
          hint="Accepted, assigned & picked up"
          icon={Truck}
          tone="orange"
        />
        <StatCard
          label="Completed Deliveries"
          value={summary.delivered}
          hint="Delivered to NGO partners"
          icon={CheckCircle2}
          tone="sage"
        />
        <StatCard
          label="Active Network"
          value={`${summary.verifiedNgos} NGOs · ${summary.activeVols} Couriers`}
          hint="Verified partner capacity"
          icon={Building2}
          tone="neutral"
        />
      </section>

      <section id="roles-section" className="section-block" aria-labelledby="roles-heading">
        <header className="section-block__header">
          <div>
            <p className="section-block__eyebrow">Role Workspaces</p>
            <h2 id="roles-heading" className="section-block__title">
              Four coordinated experiences
            </h2>
          </div>
          <p className="section-block__subtitle">
            Switch between Donor, NGO, Volunteer, and Admin views—changes made in one role update
            every connected dashboard.
          </p>
        </header>

        <div className="roles-grid">
          {USER_ROLES.map((role) => {
            const Icon = ROLE_ICONS[role.id];
            return (
              <article key={role.id} className="role-card">
                <div className="role-card__top">
                  <span className={`role-card__icon role-card__icon--${role.accentTone}`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <StatusPill tone={role.accentTone}>{role.shortLabel}</StatusPill>
                </div>

                <h3 className="role-card__title">{role.label}</h3>
                <p className="role-card__audience">{role.audience}</p>
                <p className="role-card__summary">{role.summary}</p>

                <ul className="role-card__list">
                  {role.plannedCapabilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="role-card__footer">
                  <Link to={role.route} className="role-card__link">
                    <span>Open {role.shortLabel} Workspace</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-block" aria-labelledby="lifecycle-heading">
        <header className="section-block__header">
          <div>
            <p className="section-block__eyebrow">Redistribution Workflow</p>
            <h2 id="lifecycle-heading" className="section-block__title">
              Donation lifecycle stages
            </h2>
          </div>
          <p className="section-block__subtitle">
            Shared status transitions connecting donor listings through NGO acceptance, volunteer
            pickup, and confirmed delivery.
          </p>
        </header>

        <ol className="lifecycle-grid">
          {LIFECYCLE_STAGES.map((stage) => (
            <li key={stage.step} className="lifecycle-card">
              <div className="lifecycle-card__meta">
                <span className="lifecycle-card__step">{stage.step}</span>
                <span className="lifecycle-card__owner">{stage.owner}</span>
              </div>
              <h3 className="lifecycle-card__name">{stage.name}</h3>
              <p className="lifecycle-card__detail">{stage.detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
