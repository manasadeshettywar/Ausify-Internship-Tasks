import { useRef, useState } from 'react';
import { WireframePlaceholder } from '../components/wireframe/WireframePlaceholder.jsx';
import { useWireframe } from '../context/WireframeContext.jsx';

export function WelcomeScreen() {
  const { phoneNumber, loginWithPhone } = useWireframe();
  const [phoneInput, setPhoneInput] = useState(phoneNumber || '');
  const [error, setError] = useState('');
  const [showHelpDetails, setShowHelpDetails] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const digitsOnly = phoneInput.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Enter at least 10 digits to continue (e.g., 9876543210).');
      inputRef.current?.focus();
      return;
    }
    setError('');
    loginWithPhone(phoneInput);
  };

  const handleUseDemo = () => {
    setPhoneInput('+91 98765 43210');
    setError('');
  };

  return (
    <div className="screen-container screen-container--centered">
      <div className="wf-stack-md">
        {/* QueueWise Logo Placeholder */}
        <div className="wf-row wf-row--start" style={{ paddingTop: '12px' }}>
          <div className="wf-row" style={{ gap: '12px' }}>
            <WireframePlaceholder label="LOGO" width={56} height={56} />
            <div className="wf-stack-xs">
              <span className="wf-heading-md">QueueWise</span>
              <span className="wf-text-muted wf-mono">
                HOSPITAL QUEUE WIREFRAME
              </span>
            </div>
          </div>
          <span className="wf-badge">SCREEN 01</span>
        </div>

        <hr className="wf-divider" />

        {/* Welcome Heading */}
        <div className="wf-stack-xs" style={{ paddingTop: '8px' }}>
          <h2 className="wf-heading-lg">Welcome to QueueWise</h2>
          <p className="wf-text-body">
            Book hospital appointments and track your live OPD queue position
            from your phone.
          </p>
        </div>

        {/* Phone Number Login Form */}
        <form
          className="wf-card"
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="login-heading"
        >
          <div className="wf-section-header">
            <span id="login-heading" className="wf-section-title">
              Patient Sign In
            </span>
            <button
              type="button"
              className="wf-link-btn"
              onClick={handleUseDemo}
            >
              Fill sample
            </button>
          </div>

          <div className="wf-field">
            <label htmlFor="login-phone" className="wf-label">
              Phone Number <span aria-hidden="true">*</span>
            </label>
            <input
              ref={inputRef}
              id="login-phone"
              name="phone"
              type="tel"
              className="wf-input"
              placeholder="+91 98765 43210"
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="done"
              required
              value={phoneInput}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? 'login-phone-error' : 'login-phone-hint'}
              onChange={(e) => {
                setPhoneInput(e.target.value);
                if (error) setError('');
              }}
            />
            <span id="login-phone-hint" className="wf-field-hint">
              Enter 10-digit mobile number (wireframe placeholder login).
            </span>
            {error ? (
              <div
                id="login-phone-error"
                className="wf-field-error"
                role="status"
                aria-live="polite"
              >
                {error}
              </div>
            ) : null}
          </div>

          <button type="submit" className="wf-btn wf-btn--primary wf-btn--block">
            Continue
          </button>
        </form>
      </div>

      {/* Simple Login Assistance Text */}
      <div className="wf-stack-sm">
        <div className="wf-notice wf-stack-xs">
          <div className="wf-row">
            <span className="wf-label">Login Assistance</span>
            <button
              type="button"
              className="wf-link-btn"
              aria-expanded={showHelpDetails}
              onClick={() => setShowHelpDetails((prev) => !prev)}
            >
              {showHelpDetails ? 'Hide help' : 'Need help?'}
            </button>
          </div>
          <p className="wf-text-muted">
            Use the mobile number registered at the hospital OPD counter. No
            password is required in this wireframe.
          </p>
          {showHelpDetails ? (
            <p className="wf-text-muted wf-mono">
              Helpdesk Placeholder: Desk Ext. 101 • Mon–Sat 08:00–20:00
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
