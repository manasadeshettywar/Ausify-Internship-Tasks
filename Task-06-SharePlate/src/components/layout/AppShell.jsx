import { Header } from './Header';
import { Footer } from './Footer';
import './AppShell.css';

export function AppShell({ children }) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="app-shell__main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
