import { useWireframe } from '../../context/WireframeContext.jsx';
import { BottomNav } from './BottomNav.jsx';

const SCREENS_WITH_BOTTOM_NAV = new Set(['home', 'queue', 'appointments']);

export function PhoneShell({ children }) {
  const { currentScreen, screenBodyRef } = useWireframe();
  const showBottomNav = SCREENS_WITH_BOTTOM_NAV.has(currentScreen);

  return (
    <div className="phone-stage-column">
      <div
        className="phone-frame"
        role="region"
        aria-label="QueueWise Mobile Wireframe Viewport 390 by 844"
      >
        <div className="phone-status-bar" aria-hidden="true">
          <span>9:41</span>
          <span>QUEUEWISE • WIREFRAME</span>
          <span className="phone-status-indicators">
            <span>[5G]</span>
            <span>[100%]</span>
          </span>
        </div>

        <main ref={screenBodyRef} className="phone-screen-body">
          {children}
        </main>

        {showBottomNav ? <BottomNav /> : null}
      </div>

      <div className="phone-frame-caption" aria-hidden="true">
        <span>MOBILE FRAME: 390 × 844 PX</span>
        <span>LOW-FIDELITY GRAYSCALE</span>
      </div>
    </div>
  );
}
