import { NavLink } from 'react-router-dom';
import { useEmergency } from '../context/EmergencyContext';
import {
  LayoutDashboard,
  Ambulance,
  Hospital,
  CarFront,
  TrafficCone,
  Siren,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Home' },
  { to: '/driver', icon: Ambulance, label: 'Driver' },
  { to: '/hospital', icon: Hospital, label: 'Hospital' },
  { to: '/alerts', icon: CarFront, label: 'Alerts' },
  { to: '/signals', icon: TrafficCone, label: 'Signals' },
];

export default function Sidebar() {
  const { tripActive } = useEmergency();

  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <div className={`logo-icon ${tripActive ? 'logo-active' : ''}`}>
          <Siren size={24} />
        </div>
        <span className="logo-text">GP</span>
      </div>

      <div className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <item.icon size={20} />
            <span className="sidebar-link-label">{item.label}</span>
          </NavLink>
        ))}
      </div>

      {tripActive && (
        <div className="sidebar-status">
          <div className="status-dot" />
          <span className="status-label">LIVE</span>
        </div>
      )}
    </nav>
  );
}
