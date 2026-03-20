import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEmergency } from '../context/EmergencyContext';
import MapView from '../components/MapView';
import {
  Siren, User, Droplets, AlertTriangle, Building2,
  Play, Square, Clock, Signal, Users, CheckCircle2,
  Activity, Navigation, Gauge,
} from 'lucide-react';
import './DriverDashboard.css';

export default function DriverDashboard() {
  const {
    tripActive, startTrip, stopTrip,
    patientInfo, setPatientInfo,
    totalProgress, etaMinutes, etaSeconds,
    alertedCount, signalsCleared,
    hospitals, currentPositionIndex,
  } = useEmergency();

  const [formValid, setFormValid] = useState(false);

  const handleInputChange = (field, value) => {
    const updated = { ...patientInfo, [field]: value };
    setPatientInfo(updated);
    setFormValid(updated.name && updated.condition);
  };

  const handleStartTrip = () => {
    if (!formValid && !tripActive) return;
    startTrip();
  };

  return (
    <div className="driver-dashboard">
      <div className="page-header">
        <h1>🚑 Ambulance Driver Dashboard</h1>
        <p>Start an emergency trip to activate the green corridor</p>
      </div>

      <div className="driver-layout">
        {/* Left: Form / Status */}
        <div className="driver-left">
          <AnimatePresence mode="wait">
            {!tripActive ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="patient-form glass-card"
              >
                <h3><User size={18} /> Patient Information</h3>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Patient Name *</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Enter patient name"
                      value={patientInfo.name}
                      onChange={e => handleInputChange('name', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Age</label>
                    <input
                      type="number"
                      className="input-field"
                      placeholder="Age"
                      value={patientInfo.age}
                      onChange={e => handleInputChange('age', e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label">Condition *</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="e.g. Cardiac arrest, accident, stroke"
                      value={patientInfo.condition}
                      onChange={e => handleInputChange('condition', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Blood Group</label>
                    <select
                      className="select-field"
                      value={patientInfo.bloodGroup}
                      onChange={e => handleInputChange('bloodGroup', e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Severity</label>
                    <select
                      className="select-field"
                      value={patientInfo.severity}
                      onChange={e => handleInputChange('severity', e.target.value)}
                    >
                      <option value="critical">🔴 Critical</option>
                      <option value="serious">🟠 Serious</option>
                      <option value="moderate">🟡 Moderate</option>
                      <option value="minor">🟢 Minor</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label">Destination Hospital</label>
                    <select
                      className="select-field"
                      value={patientInfo.hospital}
                      onChange={e => handleInputChange('hospital', e.target.value)}
                    >
                      {hospitals.map(h => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  className={`start-trip-btn ${formValid ? 'active' : 'disabled'}`}
                  onClick={handleStartTrip}
                  disabled={!formValid}
                >
                  <div className="btn-pulse-ring" />
                  <Siren size={24} />
                  <span>Start Emergency Trip</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="status"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="trip-status"
              >
                {/* Live indicator */}
                <div className="live-banner">
                  <div className="live-dot" />
                  <span>EMERGENCY TRIP ACTIVE</span>
                </div>

                {/* ETA */}
                <div className="eta-card glass-card">
                  <Clock size={20} />
                  <div className="eta-time">
                    <span className="eta-value">{etaMinutes}</span>
                    <span className="eta-unit">min</span>
                  </div>
                  <div className="eta-label">Estimated Arrival</div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${totalProgress}%` }} />
                  </div>
                </div>

                {/* Status cards */}
                <div className="status-cards">
                  <div className="mini-stat glass-card">
                    <Signal size={18} className="text-green" />
                    <div>
                      <div className="mini-stat-value">{signalsCleared}/8</div>
                      <div className="mini-stat-label">Signals Cleared</div>
                    </div>
                  </div>

                  <div className="mini-stat glass-card">
                    <Users size={18} className="text-amber" />
                    <div>
                      <div className="mini-stat-value">{alertedCount}/6</div>
                      <div className="mini-stat-label">Drivers Alerted</div>
                    </div>
                  </div>

                  <div className="mini-stat glass-card">
                    <CheckCircle2 size={18} className="text-blue" />
                    <div>
                      <div className="mini-stat-value">Active</div>
                      <div className="mini-stat-label">Hospital Notified</div>
                    </div>
                  </div>

                  <div className="mini-stat glass-card">
                    <Gauge size={18} className="text-purple" />
                    <div>
                      <div className="mini-stat-value">72 km/h</div>
                      <div className="mini-stat-label">Avg Speed</div>
                    </div>
                  </div>
                </div>

                {/* Patient summary */}
                <div className="patient-summary glass-card">
                  <h4>Patient: {patientInfo.name || 'N/A'}</h4>
                  <div className="patient-tags">
                    {patientInfo.condition && (
                      <span className="badge badge-red">
                        <Activity size={12} />
                        {patientInfo.condition}
                      </span>
                    )}
                    {patientInfo.bloodGroup && (
                      <span className="badge badge-amber">
                        <Droplets size={12} />
                        {patientInfo.bloodGroup}
                      </span>
                    )}
                    <span className="badge badge-blue">
                      <Building2 size={12} />
                      {patientInfo.hospital}
                    </span>
                  </div>
                </div>

                <button className="stop-trip-btn" onClick={stopTrip}>
                  <Square size={18} />
                  <span>End Trip</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Map */}
        <div className="driver-right">
          <div className="glass-card map-card">
            <div className="map-header">
              <Navigation size={18} />
              <span>Live Route Map</span>
              {tripActive && <span className="badge badge-green">LIVE</span>}
            </div>
            <MapView height="500px" />
          </div>
        </div>
      </div>
    </div>
  );
}
