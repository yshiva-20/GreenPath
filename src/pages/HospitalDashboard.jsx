import { motion } from 'framer-motion';
import { useEmergency } from '../context/EmergencyContext';
import MapView from '../components/MapView';
import {
  Clock, User, Droplets, AlertTriangle, Activity,
  BedDouble, Stethoscope, Syringe, Heart, CheckCircle,
  XCircle, Building2, Phone, Wifi,
} from 'lucide-react';
import './HospitalDashboard.css';

const severityConfig = {
  critical: { color: '#ef4444', label: 'CRITICAL', icon: AlertTriangle },
  serious: { color: '#f59e0b', label: 'SERIOUS', icon: AlertTriangle },
  moderate: { color: '#eab308', label: 'MODERATE', icon: Activity },
  minor: { color: '#10b981', label: 'MINOR', icon: Activity },
};

const bedPrepTasks = [
  { label: 'ER Bay cleared & sanitized', icon: BedDouble, delay: 2 },
  { label: 'On-call doctor notified', icon: Stethoscope, delay: 4 },
  { label: 'Blood bank alerted', icon: Droplets, delay: 6 },
  { label: 'IV & medication prepared', icon: Syringe, delay: 8 },
  { label: 'Vitals monitor set up', icon: Heart, delay: 10 },
  { label: 'Trauma team on standby', icon: User, delay: 12 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function HospitalDashboard() {
  const {
    tripActive, patientInfo, etaMinutes, etaSeconds,
    totalProgress, currentPositionIndex,
  } = useEmergency();

  const severity = severityConfig[patientInfo.severity] || severityConfig.critical;
  const SeverityIcon = severity.icon;
  const prepProgress = tripActive ? Math.min(100, Math.round((currentPositionIndex / 12) * 100)) : 0;

  return (
    <div className="hospital-dashboard">
      <div className="page-header">
        <h1>🏥 Hospital ER Dashboard</h1>
        <p>Real-time incoming patient information & bed preparation</p>
      </div>

      {!tripActive ? (
        <motion.div
          className="no-trip glass-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <Wifi size={48} className="no-trip-icon" />
          <h2>Waiting for Incoming Emergency</h2>
          <p>The dashboard will activate automatically when an ambulance starts a trip to this hospital.</p>
          <div className="no-trip-hint">
            Go to <strong>Driver Dashboard</strong> → Fill patient info → Tap <strong>"Start Emergency Trip"</strong>
          </div>
        </motion.div>
      ) : (
        <div className="hospital-grid">
          {/* Top: Live ETA */}
          <motion.div
            className="eta-banner"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="eta-left">
              <div className="eta-siren" />
              <div>
                <div className="eta-heading">INCOMING EMERGENCY</div>
                <div className="eta-subtext">Ambulance en route to ER</div>
              </div>
            </div>
            <div className="eta-right">
              <div className="eta-number">{etaMinutes}</div>
              <div className="eta-min">min ETA</div>
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="glass-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
          >
            <div className="progress-header">
              <span>Route Progress</span>
              <span className="progress-pct">{Math.round(totalProgress)}%</span>
            </div>
            <div className="progress-bar" style={{ height: '10px' }}>
              <div className="progress-fill" style={{ width: `${totalProgress}%` }} />
            </div>
          </motion.div>

          <div className="hospital-cols">
            {/* Left: Patient Info */}
            <motion.div
              className="patient-card glass-card"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
            >
              <div className="card-header">
                <User size={18} />
                <span>Patient Details</span>
                <span className="badge badge-red" style={{ marginLeft: 'auto' }}>
                  <SeverityIcon size={12} />
                  {severity.label}
                </span>
              </div>

              <div className="patient-details">
                <div className="detail-row">
                  <span className="detail-label">Name</span>
                  <span className="detail-value">{patientInfo.name || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Age</span>
                  <span className="detail-value">{patientInfo.age || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Condition</span>
                  <span className="detail-value highlight">{patientInfo.condition || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Blood Group</span>
                  <span className="detail-value">
                    {patientInfo.bloodGroup ? (
                      <span className="badge badge-amber">
                        <Droplets size={12} />
                        {patientInfo.bloodGroup}
                      </span>
                    ) : 'N/A'}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Hospital</span>
                  <span className="detail-value">{patientInfo.hospital}</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Bed Prep */}
            <motion.div
              className="prep-card glass-card"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={3}
            >
              <div className="card-header">
                <BedDouble size={18} />
                <span>Bed Preparation</span>
                <span className="badge badge-green" style={{ marginLeft: 'auto' }}>
                  {prepProgress}% Ready
                </span>
              </div>

              <div className="prep-list">
                {bedPrepTasks.map((task, i) => {
                  const done = currentPositionIndex >= task.delay;
                  return (
                    <motion.div
                      key={task.label}
                      className={`prep-item ${done ? 'prep-done' : ''}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      {done ? (
                        <CheckCircle size={18} className="prep-icon-done" />
                      ) : (
                        <XCircle size={18} className="prep-icon-pending" />
                      )}
                      <span>{task.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            className="glass-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={4}
          >
            <div className="card-header" style={{ marginBottom: 'var(--space-md)' }}>
              <Building2 size={18} />
              <span>Ambulance Location</span>
              <span className="badge badge-green" style={{ marginLeft: 'auto' }}>TRACKING</span>
            </div>
            <MapView height="350px" showSignals={false} showDriverRadius={false} />
          </motion.div>
        </div>
      )}
    </div>
  );
}
