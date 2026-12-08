import { useState } from 'react';
import { WireframePlaceholder } from '../components/wireframe/WireframePlaceholder.jsx';
import { useWireframe } from '../context/WireframeContext.jsx';
import { DEPARTMENTS, DOCTORS } from '../data/wireframeData.js';

export function HomeScreen() {
  const {
    patientName,
    phoneNumber,
    appointments,
    navigateTo,
    selectDoctorAndView,
    viewQueueForAppointment,
  } = useWireframe();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const upcomingPreview = appointments[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDepartment =
      selectedDepartment === 'All' || doc.specialization === selectedDepartment;
    if (!matchesDepartment) return false;
    if (!normalizedQuery) return true;
    return (
      doc.name.toLowerCase().includes(normalizedQuery) ||
      doc.specialization.toLowerCase().includes(normalizedQuery) ||
      doc.hospital.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="screen-container">
      {/* Greeting & Profile Placeholder */}
      <header className="wf-row">
        <div className="wf-row" style={{ gap: '10px' }}>
          <WireframePlaceholder label="USER" width={44} height={44} />
          <div className="wf-stack-xs">
            <h2 className="wf-heading-md">Hello, {patientName}</h2>
            <span className="wf-text-muted wf-mono">
              {phoneNumber || '+91 98765 43210 (Sample)'}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="wf-btn wf-btn--secondary wf-btn--sm"
          onClick={() => navigateTo('welcome')}
        >
          Sign Out
        </button>
      </header>

      <hr className="wf-divider" />

      {/* Search Doctors or Hospitals */}
      <search>
        <form
          className="wf-field"
          onSubmit={(e) => e.preventDefault()}
          role="search"
        >
          <label htmlFor="home-search" className="wf-label">
            Search Doctors or Hospitals
          </label>
          <div className="wf-row" style={{ gap: '8px' }}>
            <input
              id="home-search"
              name="q"
              type="search"
              className="wf-input"
              placeholder="Search doctor, specialty, hospital..."
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery ? (
              <button
                type="button"
                className="wf-btn wf-btn--secondary wf-btn--sm"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            ) : null}
          </div>
        </form>
      </search>

      {/* Upcoming Appointment Preview */}
      {upcomingPreview ? (
        <section
          className="wf-card wf-card--highlight"
          aria-labelledby="upcoming-preview-title"
        >
          <div className="wf-section-header">
            <h3 id="upcoming-preview-title" className="wf-section-title">
              Upcoming Appointment
            </h3>
            <span className="wf-badge wf-badge--solid">
              TOKEN #{upcomingPreview.queueNumber}
            </span>
          </div>

          <div className="wf-row wf-row--start">
            <div className="wf-stack-xs">
              <span className="wf-heading-sm">
                {upcomingPreview.doctorName}
              </span>
              <span className="wf-text-body">
                {upcomingPreview.hospital} • {upcomingPreview.opdRoom}
              </span>
              <span className="wf-text-muted wf-mono">
                {upcomingPreview.date} • {upcomingPreview.time} • Serving #
                {upcomingPreview.servingNumber}
              </span>
            </div>
          </div>

          <div className="wf-grid-2">
            <button
              type="button"
              className="wf-btn wf-btn--primary wf-btn--sm"
              onClick={() => viewQueueForAppointment(upcomingPreview.id)}
            >
              Track Queue
            </button>
            <button
              type="button"
              className="wf-btn wf-btn--secondary wf-btn--sm"
              onClick={() => navigateTo('appointments')}
            >
              All ({appointments.length})
            </button>
          </div>
        </section>
      ) : null}

      {/* Department Categories */}
      <section aria-labelledby="departments-heading" className="wf-stack-sm">
        <div className="wf-section-header">
          <h3 id="departments-heading" className="wf-section-title">
            Departments
          </h3>
          <span className="wf-text-muted wf-mono">
            {filteredDoctors.length} listed
          </span>
        </div>

        <div className="wf-chip-scroll" role="group" aria-label="Departments">
          {DEPARTMENTS.map((dept) => {
            const isActive = selectedDepartment === dept;
            return (
              <button
                key={dept}
                type="button"
                className={`wf-chip ${isActive ? 'wf-chip--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setSelectedDepartment(dept)}
              >
                {dept}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Doctors */}
      <section aria-labelledby="featured-doctors-heading" className="wf-stack-sm">
        <div className="wf-section-header">
          <h3 id="featured-doctors-heading" className="wf-section-title">
            Featured Doctors
          </h3>
          <span className="wf-text-muted">Tap to view details</span>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="wf-card wf-card--subtle">
            <p className="wf-text-body">
              No sample doctors match "{searchQuery}".
            </p>
            <button
              type="button"
              className="wf-btn wf-btn--secondary wf-btn--sm"
              onClick={() => {
                setSearchQuery('');
                setSelectedDepartment('All');
              }}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="wf-stack-sm">
            {filteredDoctors.map((doctor) => (
              <button
                key={doctor.id}
                type="button"
                className="wf-card wf-card--interactive"
                onClick={() => selectDoctorAndView(doctor.id)}
              >
                <div className="wf-row wf-row--start" style={{ gap: '12px' }}>
                  <WireframePlaceholder label="DOC" width={54} height={54} />
                  <div className="wf-stack-xs" style={{ flex: 1 }}>
                    <div className="wf-row">
                      <span className="wf-heading-sm">{doctor.name}</span>
                      <span className="wf-badge">{doctor.specialization}</span>
                    </div>
                    <span className="wf-text-body">{doctor.hospital}</span>
                    <div className="wf-row">
                      <span className="wf-text-muted wf-mono">
                        Next: {doctor.nextSlot}
                      </span>
                      <span className="wf-text-muted wf-mono">Details →</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
