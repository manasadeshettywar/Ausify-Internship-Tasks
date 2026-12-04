import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import ToastContainer from './ToastContainer';

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="gd-shell">
      <Sidebar mobileOpen={mobileMenuOpen} onCloseMobile={() => setMobileMenuOpen(false)} />
      <div className="gd-main-area">
        <Topbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <main className="gd-content">
          <Outlet />
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
