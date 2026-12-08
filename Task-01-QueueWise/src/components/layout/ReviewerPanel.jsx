import { useWireframe } from '../../context/WireframeContext.jsx';
import { SCREEN_SPECS } from '../../data/wireframeData.js';

export function ReviewerPanel() {
  const { currentScreen, navigateTo, resetWireframe } = useWireframe();
  const activeSpec =
    SCREEN_SPECS.find((s) => s.id === currentScreen) || SCREEN_SPECS[0];

  return (
    <aside className="reviewer-panel" aria-label="Wireframe Review Controls">
      <div className="reviewer-header">
        <span className="reviewer-kicker">Task 01 • Mobile App Wireframe</span>
        <h1 className="reviewer-title">QueueWise</h1>
        <p className="reviewer-subtitle">
          Hospital Appointment &amp; Queue Management App — low-fidelity
          grayscale structural wireframe.
        </p>
        <div className="reviewer-meta-row">
          <span className="wf-badge">390 × 844 px</span>
          <span className="wf-badge">6 Screens</span>
          <span className="wf-badge">Grayscale Only</span>
        </div>
      </div>

      <div>
        <div className="reviewer-section-label">Jump to Screen</div>
        <div className="reviewer-screen-list">
          {SCREEN_SPECS.map((screen) => {
            const isActive = screen.id === currentScreen;
            return (
              <button
                key={screen.id}
                type="button"
                className={`reviewer-screen-btn ${isActive ? 'reviewer-screen-btn--active' : ''}`}
                onClick={() => navigateTo(screen.id)}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="reviewer-screen-num">{screen.num}</span>
                <span>{screen.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="reviewer-spec-box">
        <div className="reviewer-section-label" style={{ marginBottom: 0 }}>
          Active Screen: {activeSpec.num}. {activeSpec.title}
        </div>
        <ul className="reviewer-spec-list">
          {activeSpec.blocks.map((block) => (
            <li key={block}>{block}</li>
          ))}
        </ul>
      </div>

      <div>
        <div className="reviewer-section-label">Primary User Flow</div>
        <div className="reviewer-flow-text">
          01 Login → 02 Home → 03 Doctor Details → 04 Booking → 05 Queue
          Tracking ⇄ 06 My Appointments
        </div>
      </div>

      <div className="reviewer-actions">
        <span className="wf-text-muted wf-mono">Placeholder data only</span>
        <button
          type="button"
          className="wf-btn wf-btn--secondary wf-btn--sm"
          onClick={resetWireframe}
        >
          Reset Flow
        </button>
      </div>
    </aside>
  );
}
