import { useWireframe } from '../context/WireframeContext.jsx';

export function MyAppointmentsScreen() {
  const {
    appointments,
    navigateTo,
    selectDoctorAndView,
    viewQueueForAppointment,
  } = useWireframe();

  return (
    <>
      <div className="app-topbar">
        <div className="app-topbar-left">
          <h2 className="app-topbar-title">My Appointments</h2>
        </div>
        <button
          type="button"
          className="wf-btn wf-btn--secondary wf-btn--sm"
          onClick={() => navigateTo('home')}
        >
          + Book New
        </button>
      </div>

      <div className="screen-container">
        <div className="wf-section-header">
          <span className="wf-section-title">
            Upcoming Appointments ({appointments.length})
          </span>
          <span className="wf-text-muted wf-mono">SCREEN 06</span>
        </div>

        <div className="wf-stack-md">
          {appointments.map((apt) => (
            <article
              key={apt.id}
              className="wf-card"
              aria-labelledby={`apt-title-${apt.id}`}
            >
              {/* Date, Time & Status */}
              <div className="wf-row">
                <span className="wf-text-muted wf-mono">
                  {apt.date} • {apt.time}
                </span>
                <span
                  className={`wf-badge ${
                    apt.status === 'In Queue' ||
                    apt.status === 'Next Up' ||
                    apt.status === 'Now Serving'
                      ? 'wf-badge--solid'
                      : ''
                  }`}
                >
                  {apt.status}
                </span>
              </div>

              <hr className="wf-divider" />

              {/* Doctor & Hospital Details */}
              <div className="wf-stack-xs">
                <h3 id={`apt-title-${apt.id}`} className="wf-heading-md">
                  {apt.doctorName}
                </h3>
                <span className="wf-text-body">
                  {apt.specialization} • {apt.opdRoom}
                </span>
                <span className="wf-text-muted">
                  {apt.hospital} ({apt.location})
                </span>
              </div>

              {/* Queue Token Summary */}
              <div className="wf-notice wf-row wf-mono">
                <span>Token #{apt.queueNumber}</span>
                <span>Serving #{apt.servingNumber}</span>
                <span>ID: {apt.id.toUpperCase()}</span>
              </div>

              {/* Actions */}
              <div className="wf-grid-2">
                <button
                  type="button"
                  className="wf-btn wf-btn--primary wf-btn--sm"
                  onClick={() => viewQueueForAppointment(apt.id)}
                >
                  View Queue
                </button>
                <button
                  type="button"
                  className="wf-btn wf-btn--secondary wf-btn--sm"
                  onClick={() => selectDoctorAndView(apt.doctorId)}
                >
                  Doctor Info
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
