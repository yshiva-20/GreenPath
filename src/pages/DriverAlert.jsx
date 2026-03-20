import { motion } from 'framer-motion';
import { useEmergency } from '../context/EmergencyContext';
import {
  AlertTriangle, Navigation, Volume2, Shield, ChevronDown,
  Radio, Smartphone, Car,
} from 'lucide-react';
import './DriverAlert.css';

export default function DriverAlert() {
  const { tripActive, etaSeconds, nearbyDrivers, currentPosition, alertedCount } = useEmergency();

  return (
    <div className="driver-alert-page">
      <div className="page-header">
        <h1>🚗 Nearby Driver Alert View</h1>
        <p>Simulated push notification received by drivers within 500m of the ambulance</p>
      </div>

      {!tripActive ? (
        <motion.div
          className="no-trip glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Smartphone size={48} className="no-trip-icon" />
          <h2>No Active Emergency</h2>
          <p>When an ambulance starts an emergency trip, drivers within 500m will see real-time alerts on this screen.</p>
        </motion.div>
      ) : (
        <div className="alert-layout">
          {/* Main Alert */}
          <motion.div
            className="emergency-alert"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
          >
            <div className="alert-siren-bar" />

            <div className="alert-content">
              <div className="alert-icon-wrapper">
                <div className="alert-pulse r1" />
                <div className="alert-pulse r2" />
                <div className="alert-pulse r3" />
                <div className="alert-main-icon">
                  <AlertTriangle size={40} />
                </div>
              </div>

              <h2 className="alert-title">AMBULANCE APPROACHING</h2>
              <p className="alert-subtitle">CLEAR THE ROAD IMMEDIATELY</p>

              <div className="alert-direction">
                <Navigation size={24} style={{ transform: 'rotate(45deg)' }} />
                <div>
                  <div className="dir-label">Approaching from</div>
                  <div className="dir-value">Behind — Right Lane</div>
                </div>
              </div>

              <div className="alert-stats">
                <div className="alert-stat">
                  <div className="alert-stat-value">{Math.max(50, 500 - alertedCount * 80)}m</div>
                  <div className="alert-stat-label">Distance</div>
                </div>
                <div className="alert-stat-divider" />
                <div className="alert-stat">
                  <div className="alert-stat-value">{etaSeconds}s</div>
                  <div className="alert-stat-label">Passes in</div>
                </div>
                <div className="alert-stat-divider" />
                <div className="alert-stat">
                  <div className="alert-stat-value">72</div>
                  <div className="alert-stat-label">km/h</div>
                </div>
              </div>

              <div className="alert-audio">
                <Volume2 size={18} />
                <div className="audio-bars">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="audio-bar"
                      style={{
                        height: `${Math.random() * 24 + 8}px`,
                        animationDelay: `${i * 0.08}s`,
                      }}
                    />
                  ))}
                </div>
                <span>Audio Alert Active</span>
              </div>

              <div className="alert-instruction">
                <Shield size={16} />
                <span>Move to the left side of the road to let the ambulance pass</span>
              </div>
            </div>

            <div className="alert-siren-bar bottom" />
          </motion.div>

          {/* Alerted Drivers List */}
          <motion.div
            className="alerted-list glass-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="card-header">
              <Radio size={18} />
              <span>Alerted Drivers ({alertedCount}/{nearbyDrivers.length})</span>
            </div>

            <div className="drivers-list">
              {nearbyDrivers.map((driver, i) => (
                <motion.div
                  key={driver.id}
                  className={`driver-item ${driver.alerted ? 'alerted' : ''}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="driver-avatar">
                    <Car size={16} />
                  </div>
                  <div className="driver-info">
                    <div className="driver-name">{driver.name}</div>
                    <div className="driver-vehicle">{driver.vehicle}</div>
                  </div>
                  <span className={`badge ${driver.alerted ? 'badge-green' : 'badge-amber'}`}>
                    {driver.alerted ? '✓ Alerted' : 'Pending'}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
