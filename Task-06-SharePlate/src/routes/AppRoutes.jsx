import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';
import { DonorDashboardPage } from '../pages/DonorDashboardPage';
import { LandingEntryPage } from '../pages/LandingEntryPage';
import { NgoDashboardPage } from '../pages/NgoDashboardPage';
import { VolunteerDashboardPage } from '../pages/VolunteerDashboardPage';

export function AppRoutes() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<LandingEntryPage />} />
        <Route path="/donor" element={<DonorDashboardPage />} />
        <Route path="/ngo" element={<NgoDashboardPage />} />
        <Route path="/volunteer" element={<VolunteerDashboardPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
