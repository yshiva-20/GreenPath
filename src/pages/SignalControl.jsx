import { motion } from 'framer-motion';
import { useEmergency } from '../context/EmergencyContext';
import MapView from '../components/MapView';
import {
  TrafficCone, CheckCircle, XCircle, Clock, Zap,
  MapPin, ArrowRight, Radio,
} from 'lucide-react';
import './SignalControl.css';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function SignalControl() {
  const { tripActive, signals, signalsCleared, totalProgress, etaMinutes } = useEmergency();

  const greenCount = signals.filter(s => s.state === 'green').length;

  return (
    <div className="signal-control">
      <div className="page-header">
        <h1>🚦 Traffic Signal Control</h1>
        <p>Real-time green corridor signal management</p>
      </div>

      {!tripActive ? (
        <motion.div
          className="no-trip glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <TrafficCone size={48} className="no-trip-icon" />
          <h2>No Active Green Corridor</h2>
          <p>Traffic signals will auto-switch to green when an emergency trip is active. Start a trip from the Driver Dashboard.</p>
        </motion.div>
      ) : (
        <div className="signal-layout">
          {/* Stats */}
          <div className="signal-stats">
            <motion.div className="signal-stat-card glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
              <div className="stat-icon-wrap green">
                <CheckCircle size={20} />
              </div>
              <div className="stat-num">{greenCount}</div>
              <div className="stat-lbl">Signals Green</div>
            </motion.div>

            <motion.div className="signal-stat-card glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={1}>
              <div className="stat-icon-wrap red">
                <XCircle size={20} />
              </div>
              <div className="stat-num">{signals.length - greenCount}</div>
              <div className="stat-lbl">Signals Pending</div>
            </motion.div>

            <motion.div className="signal-stat-card glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
              <div className="stat-icon-wrap blue">
                <Clock size={20} />
              </div>
              <div className="stat-num">{etaMinutes}m</div>
              <div className="stat-lbl">ETA</div>
            </motion.div>

            <motion.div className="signal-stat-card glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={3}>
              <div className="stat-icon-wrap purple">
                <Zap size={20} />
              </div>
              <div className="stat-num">{Math.round(totalProgress)}%</div>
              <div className="stat-lbl">Progress</div>
            </motion.div>
          </div>

          <div className="signal-main">
            {/* Signal List */}
            <motion.div
              className="signal-list-card glass-card"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={4}
            >
              <div className="card-header">
                <TrafficCone size={18} />
                <span>Green Corridor Timeline</span>
                <span className="badge badge-green" style={{ marginLeft: 'auto' }}>
                  {greenCount}/{signals.length}
                </span>
              </div>

              <div className="signal-timeline">
                {signals.map((signal, i) => (
                  <motion.div
                    key={signal.id}
                    className={`signal-item ${signal.state === 'green' ? 'signal-green' : 'signal-red'}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="signal-timeline-dot">
                      <div className={`dot ${signal.state}`} />
                      {i < signals.length - 1 && <div className={`timeline-line ${signal.state}`} />}
                    </div>

                    <div className="signal-details">
                      <div className="signal-name">{signal.name}</div>
                      <div className="signal-coords">
                        <MapPin size={12} />
                        {signal.position[0].toFixed(4)}, {signal.position[1].toFixed(4)}
                      </div>
                    </div>

                    <div className={`signal-badge ${signal.state}`}>
                      {signal.state === 'green' ? (
                        <>
                          <CheckCircle size={14} />
                          <span>GREEN</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={14} />
                          <span>RED</span>
                        </>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              className="glass-card"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={5}
            >
              <div className="card-header" style={{ marginBottom: 'var(--space-md)' }}>
                <Radio size={18} />
                <span>Signal Map View</span>
              </div>
              <MapView height="450px" showDriverRadius={false} />
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
