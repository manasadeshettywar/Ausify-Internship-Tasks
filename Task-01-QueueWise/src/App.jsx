import { PhoneShell } from './components/layout/PhoneShell.jsx';
import { ReviewerPanel } from './components/layout/ReviewerPanel.jsx';
import { useWireframe, WireframeProvider } from './context/WireframeContext.jsx';
import { AppointmentBookingScreen } from './screens/AppointmentBookingScreen.jsx';
import { DoctorDetailsScreen } from './screens/DoctorDetailsScreen.jsx';
import { HomeScreen } from './screens/HomeScreen.jsx';
import { MyAppointmentsScreen } from './screens/MyAppointmentsScreen.jsx';
import { QueueTrackingScreen } from './screens/QueueTrackingScreen.jsx';
import { WelcomeScreen } from './screens/WelcomeScreen.jsx';

function ActiveScreen() {
  const { currentScreen } = useWireframe();

  switch (currentScreen) {
    case 'welcome':
      return <WelcomeScreen />;
    case 'home':
      return <HomeScreen />;
    case 'doctor-details':
      return <DoctorDetailsScreen />;
    case 'booking':
      return <AppointmentBookingScreen />;
    case 'queue':
      return <QueueTrackingScreen />;
    case 'appointments':
      return <MyAppointmentsScreen />;
    default:
      return <WelcomeScreen />;
  }
}

export default function App() {
  return (
    <WireframeProvider>
      <div className="review-stage">
        <PhoneShell>
          <ActiveScreen />
        </PhoneShell>
        <ReviewerPanel />
      </div>
    </WireframeProvider>
  );
}
