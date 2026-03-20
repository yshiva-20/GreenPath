import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import { useEmergency } from '../context/EmergencyContext';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';

// Custom ambulance icon
const ambulanceIcon = L.divIcon({
  html: `<div style="
    width: 36px; height: 36px; 
    background: linear-gradient(135deg, #ef4444, #dc2626);
    border-radius: 50%; 
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 20px rgba(239,68,68,0.6);
    font-size: 18px; color: white;
    animation: pulse-glow 1s infinite;
    border: 2px solid white;
  ">🚑</div>`,
  className: 'ambulance-marker',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

// Signal icons
const greenSignalIcon = L.divIcon({
  html: `<div style="
    width: 22px; height: 22px;
    background: #10b981;
    border-radius: 50%;
    box-shadow: 0 0 12px rgba(16,185,129,0.7);
    border: 2px solid rgba(255,255,255,0.3);
  "></div>`,
  className: 'signal-marker',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const redSignalIcon = L.divIcon({
  html: `<div style="
    width: 22px; height: 22px;
    background: #ef4444;
    border-radius: 50%;
    box-shadow: 0 0 12px rgba(239,68,68,0.5);
    border: 2px solid rgba(255,255,255,0.3);
  "></div>`,
  className: 'signal-marker',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function MapUpdater({ position }) {
  const mapRef = useRef(null);
  // We'll use a ref approach instead
  return null;
}

export default function MapView({ height = '400px', showSignals = true, showDriverRadius = true }) {
  const { currentPosition, routePoints, signals, tripActive, currentPositionIndex } = useEmergency();

  const traveledRoute = routePoints.slice(0, currentPositionIndex + 1);
  const remainingRoute = routePoints.slice(currentPositionIndex);

  return (
    <div style={{ height, borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-glass)' }}>
      <MapContainer
        center={currentPosition}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />

        {/* Full route (faded) */}
        <Polyline
          positions={routePoints}
          pathOptions={{ color: '#64748b', weight: 3, opacity: 0.3, dashArray: '8 8' }}
        />

        {/* Traveled route */}
        {tripActive && traveledRoute.length > 1 && (
          <Polyline
            positions={traveledRoute}
            pathOptions={{ color: '#10b981', weight: 4, opacity: 0.8 }}
          />
        )}

        {/* Remaining route */}
        {tripActive && remainingRoute.length > 1 && (
          <Polyline
            positions={remainingRoute}
            pathOptions={{ color: '#ef4444', weight: 3, opacity: 0.6, dashArray: '10 6' }}
          />
        )}

        {/* Ambulance marker */}
        {tripActive && (
          <>
            <Marker position={currentPosition} icon={ambulanceIcon}>
              <Popup>🚑 Ambulance - Moving</Popup>
            </Marker>
            {showDriverRadius && (
              <Circle
                center={currentPosition}
                radius={500}
                pathOptions={{
                  color: '#ef4444',
                  fillColor: '#ef4444',
                  fillOpacity: 0.08,
                  weight: 1,
                  dashArray: '6 4',
                }}
              />
            )}
          </>
        )}

        {/* Start marker */}
        <Marker
          position={routePoints[0]}
          icon={L.divIcon({
            html: `<div style="
              width: 18px; height: 18px;
              background: #3b82f6;
              border-radius: 50%;
              border: 2px solid white;
              box-shadow: 0 0 10px rgba(59,130,246,0.5);
            "></div>`,
            className: '',
            iconSize: [18, 18],
            iconAnchor: [9, 9],
          })}
        >
          <Popup>📍 Start Point - Ghaziabad</Popup>
        </Marker>

        {/* End marker */}
        <Marker
          position={routePoints[routePoints.length - 1]}
          icon={L.divIcon({
            html: `<div style="
              width: 18px; height: 18px;
              background: #10b981;
              border-radius: 50%;
              border: 2px solid white;
              box-shadow: 0 0 10px rgba(16,185,129,0.5);
            "></div>`,
            className: '',
            iconSize: [18, 18],
            iconAnchor: [9, 9],
          })}
        >
          <Popup>🏥 Hospital</Popup>
        </Marker>

        {/* Traffic signals */}
        {showSignals && signals.map(signal => (
          <Marker
            key={signal.id}
            position={signal.position}
            icon={signal.state === 'green' ? greenSignalIcon : redSignalIcon}
          >
            <Popup>
              🚦 {signal.name}<br />
              Status: {signal.state === 'green' ? '🟢 GREEN' : '🔴 RED'}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
