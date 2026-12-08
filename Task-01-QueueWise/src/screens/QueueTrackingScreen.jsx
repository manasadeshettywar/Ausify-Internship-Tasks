import { useWireframe } from '../context/WireframeContext.jsx';

export function QueueTrackingScreen() {
  const {
    activeAppointment,
    justBookedId,
    navigateTo,
    advanceQueueSimulation,
  } = useWireframe();

  const patientsAhead = Math.max(
    0,
    activeAppointment.queueNumber - activeAppointment.servingNumber,
  );

  const progressPercent = Math.min(
    100,
    Math.max(
      10,
      Math.round(
        (activeAppointment.servingNumber / activeAppointment.queueNumber) * 100,
      ),
    ),
  );

  const stageIndex =
    patientsAhead === 0 ? 3 : patientsAhead === 1 ? 2 : 1;

  const stages = ['Booked', 'In Queue', 'Next Up', 'Serving'];

  return (
    <>
      <div className="app-topbar">
        <div className="app-topbar-left">
          <button
            type="button"
            className="wf-back-btn"
            onClick={() => navigateTo('appointments')}
          >
            ← List
          </button>
          <h2 className="app-topbar-title">Queue Tracking</h2>
        </div>
        <span className="app-topbar-tag">SCREEN 05</span>
      </div>

      <div className="screen-container">
        {justBookedId === activeAppointment.id ? (
          <div className="wf-notice" role="status" aria-live="polite">
            <strong>Appointment Confirmed (Wireframe):</strong> Queue token #
            {activeAppointment.queueNumber} generated for{' '}
            {activeAppointment.patientName}.
          </div>
        ) : null}

        {/* Appointment Information */}
        <section
          className="wf-card wf-stack-xs"
          aria-labelledby="queue-apt-info"
        >
          <div className="wf-section-header">
            <h3 id="queue-apt-info" className="wf-section-title">
              Appointment Information
            </h3>
            <span className="wf-badge wf-mono">
              {activeAppointment.id.toUpperCase()}
            </span>
          </div>
          <p className="wf-heading-md">{activeAppointment.doctorName}</p>
          <p className="wf-text-body">
            {activeAppointment.specialization} • {activeAppointment.hospital}
          </p>
          <hr className="wf-divider" />
          <div className="wf-row wf-text-muted wf-mono">
            <span>
              {activeAppointment.date} • {activeAppointment.time}
            </span>
            <span>{activeAppointment.opdRoom}</span>
          </div>
        </section>

        {/* Queue Number & Current Serving Number */}
        <section
          className="wf-grid-2"
          aria-label="Queue number and current serving number"
        >
          <div className="wf-card wf-card--highlight wf-stack-xs">
            <span className="wf-text-muted wf-mono">YOUR QUEUE NO.</span>
            <span className="wf-heading-lg wf-mono">
              #{activeAppointment.queueNumber}
            </span>
            <span className="wf-text-muted">
              Status: {activeAppointment.status}
            </span>
          </div>

          <div className="wf-card wf-stack-xs">
            <span className="wf-text-muted wf-mono">NOW SERVING</span>
            <span className="wf-heading-lg wf-mono">
              #{activeAppointment.servingNumber}
            </span>
            <span className="wf-text-muted">
              {patientsAhead === 0
                ? 'Proceed to OPD room'
                : `${patientsAhead} patient${patientsAhead === 1 ? '' : 's'} ahead`}
            </span>
          </div>
        </section>

        {/* Estimated Waiting Time Placeholder */}
        <section
          className="wf-card wf-card--subtle wf-stack-xs"
          aria-labelledby="wait-time-heading"
        >
          <div className="wf-row">
            <h3 id="wait-time-heading" className="wf-section-title">
              Estimated Waiting Time
            </h3>
            <span className="wf-badge">PLACEHOLDER</span>
          </div>
          <p className="wf-heading-md wf-mono">
            {patientsAhead === 0
              ? '0 mins — Please enter OPD'
              : `~${activeAppointment.estWaitMinutes} mins (Estimated)`}
          </p>
          <p className="wf-text-muted">
            Static wireframe placeholder estimate. No real-time hospital queue
            API is connected.
          </p>
        </section>

        {/* Simple Queue Progress Indicator */}
        <section
          className="wf-card wf-stack-sm"
          aria-labelledby="queue-progress-heading"
        >
          <div className="wf-row">
            <h3 id="queue-progress-heading" className="wf-section-title">
              Queue Progress
            </h3>
            <span className="wf-text-muted wf-mono">{progressPercent}%</span>
          </div>

          <div
            className="wf-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
            aria-label="Queue progress indicator"
          >
            <div
              className="wf-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="wf-steps-bar" aria-label="Queue stages">
            {stages.map((label, idx) => {
              const stepClass =
                idx === stageIndex
                  ? 'wf-step-cell wf-step-cell--current'
                  : idx < stageIndex
                    ? 'wf-step-cell wf-step-cell--done'
                    : 'wf-step-cell';
              return (
                <div key={label} className={stepClass}>
                  {label}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="wf-btn wf-btn--secondary wf-btn--sm wf-btn--block"
            disabled={patientsAhead === 0}
            onClick={() => advanceQueueSimulation(activeAppointment.id)}
          >
            {patientsAhead === 0
              ? 'Queue Reached Your Token'
              : 'Simulate Next Serving (+1)'}
          </button>
        </section>

        {/* Actions */}
        <div className="wf-grid-2">
          <button
            type="button"
            className="wf-btn wf-btn--secondary wf-btn--sm"
            onClick={() => navigateTo('appointments')}
          >
            My Appointments
          </button>
          <button
            type="button"
            className="wf-btn wf-btn--primary wf-btn--sm"
            onClick={() => navigateTo('home')}
          >
            Back to Home
          </button>
        </div>
      </div>
    </>
  );
}
