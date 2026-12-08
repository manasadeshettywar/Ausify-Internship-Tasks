import { WireframePlaceholder } from '../components/wireframe/WireframePlaceholder.jsx';
import { useWireframe } from '../context/WireframeContext.jsx';

export function DoctorDetailsScreen() {
  const { selectedDoctor, navigateTo, startBookingForDoctor } = useWireframe();

  return (
    <>
      <div className="app-topbar">
        <div className="app-topbar-left">
          <button
            type="button"
            className="wf-back-btn"
            onClick={() => navigateTo('home')}
          >
            ← Back
          </button>
          <h2 className="app-topbar-title">Doctor Details</h2>
        </div>
        <span className="app-topbar-tag">SCREEN 03</span>
      </div>

      <div className="screen-container">
        {/* Doctor Image Placeholder */}
        <WireframePlaceholder label="DOCTOR PHOTO" height={140} fullWidth />

        {/* Doctor Name & Specialization */}
        <div className="wf-card">
          <div className="wf-row wf-row--start">
            <div className="wf-stack-xs">
              <h3 className="wf-heading-lg">{selectedDoctor.name}</h3>
              <span className="wf-text-body">
                {selectedDoctor.specialization} • {selectedDoctor.qualification}
              </span>
            </div>
            <span className="wf-badge">OPD</span>
          </div>
          <span className="wf-text-muted">
            {selectedDoctor.experiencePlaceholder}
          </span>
        </div>

        {/* Hospital Name & Location */}
        <section className="wf-card wf-stack-xs" aria-labelledby="hospital-info">
          <h4 id="hospital-info" className="wf-section-title">
            Hospital &amp; Location
          </h4>
          <p className="wf-heading-sm">{selectedDoctor.hospital}</p>
          <p className="wf-text-body">{selectedDoctor.location}</p>
          <p className="wf-text-muted wf-mono">{selectedDoctor.opdRoom}</p>
        </section>

        {/* Availability Information */}
        <section
          className="wf-card wf-card--subtle wf-stack-sm"
          aria-labelledby="availability-info"
        >
          <h4 id="availability-info" className="wf-section-title">
            Availability Information
          </h4>
          <div className="wf-row">
            <span className="wf-text-muted">Days</span>
            <span className="wf-heading-sm">
              {selectedDoctor.availabilityDays}
            </span>
          </div>
          <hr className="wf-divider" />
          <div className="wf-row">
            <span className="wf-text-muted">Hours</span>
            <span className="wf-heading-sm">
              {selectedDoctor.availabilityHours}
            </span>
          </div>
          <hr className="wf-divider" />
          <div className="wf-row">
            <span className="wf-text-muted">Next Available Slot</span>
            <span className="wf-badge">{selectedDoctor.nextSlot}</span>
          </div>
          <hr className="wf-divider" />
          <div className="wf-row">
            <span className="wf-text-muted">Typical Wait</span>
            <span className="wf-text-body">
              {selectedDoctor.estWaitPlaceholder}
            </span>
          </div>
        </section>

        {/* Wireframe Placeholder Notes */}
        <div className="wf-notice">
          Wireframe Note: Consultation guidelines, clinic map pin, and patient
          instructions block placeholder.
        </div>

        {/* Book Appointment CTA */}
        <button
          type="button"
          className="wf-btn wf-btn--primary wf-btn--block"
          onClick={() => startBookingForDoctor(selectedDoctor.id)}
        >
          Book Appointment
        </button>
      </div>
    </>
  );
}
