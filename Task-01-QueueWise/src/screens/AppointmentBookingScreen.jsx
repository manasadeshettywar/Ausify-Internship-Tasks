import { useRef, useState } from 'react';
import { WireframePlaceholder } from '../components/wireframe/WireframePlaceholder.jsx';
import { useWireframe } from '../context/WireframeContext.jsx';
import { BOOKING_DATES, TIME_SLOTS } from '../data/wireframeData.js';

export function AppointmentBookingScreen() {
  const {
    selectedDoctor,
    patientName,
    phoneNumber,
    navigateTo,
    confirmBooking,
  } = useWireframe();

  const [selectedDate, setSelectedDate] = useState(BOOKING_DATES[0].label);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[2].label);
  const [nameInput, setNameInput] = useState(patientName || 'Aarav Sharma');
  const [phoneInput, setPhoneInput] = useState(
    phoneNumber || '+91 98765 43210',
  );
  const [visitFor, setVisitFor] = useState('Self');
  const [error, setError] = useState('');
  const nameRef = useRef(null);

  const handleConfirm = (event) => {
    event.preventDefault();
    if (!nameInput.trim()) {
      setError('Please enter the patient name to confirm.');
      nameRef.current?.focus();
      return;
    }
    setError('');
    confirmBooking({
      doctor: selectedDoctor,
      date: selectedDate,
      time: selectedSlot,
      name: nameInput,
      phone: phoneInput,
      visitFor,
    });
  };

  return (
    <>
      <div className="app-topbar">
        <div className="app-topbar-left">
          <button
            type="button"
            className="wf-back-btn"
            onClick={() => navigateTo('doctor-details')}
          >
            ← Back
          </button>
          <h2 className="app-topbar-title">Appointment Booking</h2>
        </div>
        <span className="app-topbar-tag">SCREEN 04</span>
      </div>

      <form className="screen-container" onSubmit={handleConfirm} noValidate>
        {/* Selected Doctor Summary */}
        <section
          className="wf-card wf-card--subtle"
          aria-labelledby="selected-doctor-summary"
        >
          <span id="selected-doctor-summary" className="wf-section-title">
            Selected Doctor
          </span>
          <div className="wf-row wf-row--start" style={{ gap: '12px' }}>
            <WireframePlaceholder label="DOC" width={48} height={48} />
            <div className="wf-stack-xs">
              <span className="wf-heading-sm">{selectedDoctor.name}</span>
              <span className="wf-text-body">
                {selectedDoctor.specialization} • {selectedDoctor.opdRoom}
              </span>
              <span className="wf-text-muted">{selectedDoctor.hospital}</span>
            </div>
          </div>
        </section>

        {/* Date Selection */}
        <fieldset className="wf-stack-sm">
          <legend className="wf-section-title">1. Date Selection</legend>
          <div className="wf-grid-2" role="group" aria-label="Select date">
            {BOOKING_DATES.map((dateObj) => {
              const isSelected = selectedDate === dateObj.label;
              return (
                <button
                  key={dateObj.id}
                  type="button"
                  className={`wf-chip ${isSelected ? 'wf-chip--active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedDate(dateObj.label)}
                >
                  {dateObj.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Available Time Slots */}
        <fieldset className="wf-stack-sm">
          <legend className="wf-section-title">2. Available Time Slots</legend>
          <div
            className="wf-grid-3"
            role="group"
            aria-label="Select time slot"
          >
            {TIME_SLOTS.map((slot) => {
              const isSelected = selectedSlot === slot.label;
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={!slot.available}
                  className={`wf-chip ${isSelected ? 'wf-chip--active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSlot(slot.label)}
                >
                  {slot.available ? slot.label : `${slot.label} Full`}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Patient Details */}
        <fieldset className="wf-card wf-stack-sm">
          <legend className="wf-section-title">3. Patient Details</legend>

          <div className="wf-field">
            <label htmlFor="booking-name" className="wf-label">
              Patient Name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="booking-name"
              name="patientName"
              type="text"
              className="wf-input"
              autoComplete="name"
              required
              value={nameInput}
              aria-invalid={error ? 'true' : undefined}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError('');
              }}
            />
          </div>

          <div className="wf-field">
            <label htmlFor="booking-phone" className="wf-label">
              Contact Phone
            </label>
            <input
              id="booking-phone"
              name="patientPhone"
              type="tel"
              className="wf-input"
              autoComplete="tel"
              inputMode="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
          </div>

          <div className="wf-field">
            <span className="wf-label">Appointment For</span>
            <div className="wf-grid-2">
              {['Self', 'Family Member'].map((option) => (
                <label
                  key={option}
                  className={`wf-chip ${visitFor === option ? 'wf-chip--active' : ''}`}
                  style={{ gap: '6px', cursor: 'pointer' }}
                >
                  <input
                    type="radio"
                    name="visitFor"
                    value={option}
                    checked={visitFor === option}
                    onChange={() => setVisitFor(option)}
                    className="visually-hidden"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {error ? (
            <div className="wf-field-error" role="status" aria-live="polite">
              {error}
            </div>
          ) : null}
        </fieldset>

        {/* Summary & Confirm Button */}
        <div className="wf-notice wf-mono">
          Selected: {selectedDate} • {selectedSlot} • {visitFor}
        </div>

        <button type="submit" className="wf-btn wf-btn--primary wf-btn--block">
          Confirm Appointment
        </button>
      </form>
    </>
  );
}
