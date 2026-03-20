import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { EmergencyProvider } from './context/EmergencyContext';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import DriverDashboard from './pages/DriverDashboard';
import HospitalDashboard from './pages/HospitalDashboard';
import DriverAlert from './pages/DriverAlert';
import SignalControl from './pages/SignalControl';

function AppLayout() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="app-layout">
      {!isLanding && <Sidebar />}
      <main className={`page-content ${isLanding ? 'landing-page' : ''}`}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/driver" element={<DriverDashboard />} />
          <Route path="/hospital" element={<HospitalDashboard />} />
          <Route path="/alerts" element={<DriverAlert />} />
          <Route path="/signals" element={<SignalControl />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <EmergencyProvider>
      <Router>
        <AppLayout />
      </Router>
    </EmergencyProvider>
  );
}
