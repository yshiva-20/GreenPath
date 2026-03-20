import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ambulance, Hospital, CarFront, TrafficCone, Shield,
  Zap, Clock, Users, ArrowRight, Siren, Heart, Radio,
} from 'lucide-react';
import './Landing.css';

const stats = [
  { value: '1.5L+', label: 'Lives lost annually', icon: Heart },
  { value: '3x', label: 'Longer delays in traffic', icon: Clock },
  { value: '500m', label: 'Driver alert radius', icon: Radio },
  { value: '<8min', label: 'Target response time', icon: Zap },
];

const features = [
  {
    icon: Ambulance,
    title: 'Smart Trip Start',
    desc: 'One tap to activate the green corridor. Patient info auto-relayed to hospital.',
    color: '#ef4444',
    glow: 'rgba(239,68,68,0.3)',
    link: '/driver',
  },
  {
    icon: CarFront,
    title: 'Driver Alerts',
    desc: 'Nearby drivers within 500m get instant push alerts to clear the road.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
    link: '/alerts',
  },
  {
    icon: TrafficCone,
    title: 'Signal Override',
    desc: 'Traffic signals auto-switch to green ahead of the ambulance route.',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.3)',
    link: '/signals',
  },
  {
    icon: Hospital,
    title: 'ER Dashboard',
    desc: 'Hospital receives live ETA, patient details & bed prep instructions.',
    color: '#3b82f6',
    glow: 'rgba(59,130,246,0.3)',
    link: '/hospital',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Landing() {
  return (
    <div className="landing-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg-effects">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
        </div>

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <motion.div className="hero-badge" variants={fadeUp} custom={0}>
            <Shield size={14} />
            <span>Emergency Response System</span>
          </motion.div>

          <motion.div className="hero-icon-wrapper" variants={fadeUp} custom={0.5}>
            <div className="hero-pulse-ring ring-1" />
            <div className="hero-pulse-ring ring-2" />
            <div className="hero-pulse-ring ring-3" />
            <div className="hero-siren-icon">
              <Siren size={48} />
            </div>
          </motion.div>

          <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
            Green<span className="text-green">Path</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={fadeUp} custom={1.5}>
            Smart Ambulance Green Corridor System
          </motion.p>

          <motion.p className="hero-desc" variants={fadeUp} custom={2}>
            Creating real-time digital green corridors for ambulances.
            Every second counts — GreenPath ensures none are wasted.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp} custom={2.5}>
            <Link to="/driver" className="btn-primary">
              <Ambulance size={18} />
              Launch Driver Dashboard
              <ArrowRight size={16} />
            </Link>
            <Link to="/hospital" className="btn-secondary">
              <Hospital size={18} />
              Hospital ER View
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-card glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i * 0.5}
            >
              <stat.icon size={24} className="stat-icon" />
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>How GreenPath Works</h2>
          <p>Four pillars of the emergency green corridor system</p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i * 0.5}
            >
              <Link to={feature.link} className="feature-card glass-card">
                <div
                  className="feature-icon"
                  style={{ background: feature.glow, color: feature.color }}
                >
                  <feature.icon size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <div className="feature-arrow" style={{ color: feature.color }}>
                  <span>Explore</span>
                  <ArrowRight size={16} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <motion.div
          className="cta-content glass-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <Users size={32} className="cta-icon" />
          <h2>Every Second Saves a Life</h2>
          <p>GreenPath reduces ambulance response time by up to 60% through intelligent route clearance.</p>
          <Link to="/driver" className="btn-primary">
            <Siren size={18} />
            Start Emergency Simulation
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      <footer className="landing-footer">
        <p>GreenPath © 2026 — Built for India's Emergency Response Future</p>
      </footer>
    </div>
  );
}
