import { useWireframe } from '../../context/WireframeContext.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'queue', label: 'Queue' },
  { id: 'appointments', label: 'Appointments' },
];

function NavIcon({ id }) {
  if (id === 'home') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2 7L8 2L14 7V14H10V9.5H6V14H2V7Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }
  if (id === 'queue') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2.5" width="12" height="11" stroke="currentColor" strokeWidth="1.4" />
        <line x1="4.5" y1="6" x2="11.5" y2="6" stroke="currentColor" strokeWidth="1.4" />
        <line x1="4.5" y1="9.5" x2="9" y2="9.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" stroke="currentColor" strokeWidth="1.4" />
      <line x1="2" y1="6.5" x2="14" y2="6.5" stroke="currentColor" strokeWidth="1.4" />
      <line x1="5" y1="1.5" x2="5" y2="4" stroke="currentColor" strokeWidth="1.4" />
      <line x1="11" y1="1.5" x2="11" y2="4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function BottomNav() {
  const { currentScreen, navigateTo } = useWireframe();

  return (
    <nav className="bottom-nav" aria-label="Primary mobile navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = currentScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`bottom-nav-item ${isActive ? 'bottom-nav-item--active' : ''}`}
            onClick={() => navigateTo(item.id)}
            aria-current={isActive ? 'page' : undefined}
          >
            <NavIcon id={item.id} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
