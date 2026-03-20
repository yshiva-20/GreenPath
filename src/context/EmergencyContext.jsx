import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

const EmergencyContext = createContext(null);

// Simulated route: Ghaziabad to hospital (series of lat/lng points)
const ROUTE_POINTS = [
  [28.6692, 77.4538], // Start: Ghaziabad
  [28.6680, 77.4480],
  [28.6665, 77.4410],
  [28.6650, 77.4340],
  [28.6638, 77.4270],
  [28.6620, 77.4200],
  [28.6605, 77.4130],
  [28.6590, 77.4060],
  [28.6575, 77.3990],
  [28.6560, 77.3920],
  [28.6548, 77.3850],
  [28.6535, 77.3780],
  [28.6520, 77.3710],
  [28.6510, 77.3650],
  [28.6500, 77.3590],
  [28.6488, 77.3520],
  [28.6475, 77.3450],
  [28.6460, 77.3380],
  [28.6445, 77.3310],
  [28.6430, 77.3250], // End: Hospital
];

const TRAFFIC_SIGNALS = [
  { id: 1, name: 'GT Road & NH-24 Junction', position: [28.6680, 77.4480], state: 'red' },
  { id: 2, name: 'Wave City Crossing', position: [28.6650, 77.4340], state: 'red' },
  { id: 3, name: 'Vaishali Metro Signal', position: [28.6620, 77.4200], state: 'red' },
  { id: 4, name: 'Kaushambi Junction', position: [28.6590, 77.4060], state: 'red' },
  { id: 5, name: 'Anand Vihar Flyover', position: [28.6560, 77.3920], state: 'red' },
  { id: 6, name: 'Shahdara Chowk', position: [28.6535, 77.3780], state: 'red' },
  { id: 7, name: 'ISBT Signal', position: [28.6510, 77.3650], state: 'red' },
  { id: 8, name: 'GTB Hospital Entry', position: [28.6475, 77.3450], state: 'red' },
];

const NEARBY_DRIVERS = [
  { id: 1, name: 'Rajesh K.', vehicle: 'Swift Dzire', alerted: false },
  { id: 2, name: 'Priya S.', vehicle: 'Honda City', alerted: false },
  { id: 3, name: 'Amit V.', vehicle: 'Hyundai i20', alerted: false },
  { id: 4, name: 'Sunita M.', vehicle: 'Maruti Ertiga', alerted: false },
  { id: 5, name: 'Deepak R.', vehicle: 'Tata Nexon', alerted: false },
  { id: 6, name: 'Mehak P.', vehicle: 'Kia Seltos', alerted: false },
];

const HOSPITALS = [
  'GTB Hospital, Delhi',
  'Max Hospital, Vaishali',
  'Yashoda Hospital, Ghaziabad',
  'Columbia Asia, Ghaziabad',
  'Fortis Hospital, Noida',
];

export function EmergencyProvider({ children }) {
  const [tripActive, setTripActive] = useState(false);
  const [tripStartTime, setTripStartTime] = useState(null);
  const [currentPositionIndex, setCurrentPositionIndex] = useState(0);
  const [signals, setSignals] = useState(TRAFFIC_SIGNALS);
  const [nearbyDrivers, setNearbyDrivers] = useState(NEARBY_DRIVERS);
  const [patientInfo, setPatientInfo] = useState({
    name: '',
    age: '',
    condition: '',
    bloodGroup: '',
    severity: 'critical',
    hospital: HOSPITALS[0],
  });
  const [alertedCount, setAlertedCount] = useState(0);
  const [signalsCleared, setSignalsCleared] = useState(0);
  const intervalRef = useRef(null);

  const currentPosition = ROUTE_POINTS[currentPositionIndex] || ROUTE_POINTS[0];
  const totalProgress = (currentPositionIndex / (ROUTE_POINTS.length - 1)) * 100;
  const etaMinutes = Math.max(0, Math.round((ROUTE_POINTS.length - 1 - currentPositionIndex) * 0.8));
  const etaSeconds = Math.max(0, Math.round((ROUTE_POINTS.length - 1 - currentPositionIndex) * 48));

  const startTrip = useCallback(() => {
    setTripActive(true);
    setTripStartTime(Date.now());
    setCurrentPositionIndex(0);
    setSignals(TRAFFIC_SIGNALS.map(s => ({ ...s, state: 'red' })));
    setNearbyDrivers(NEARBY_DRIVERS.map(d => ({ ...d, alerted: false })));
    setAlertedCount(0);
    setSignalsCleared(0);
  }, []);

  const stopTrip = useCallback(() => {
    setTripActive(false);
    setTripStartTime(null);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Simulate ambulance movement
  useEffect(() => {
    if (!tripActive) return;

    intervalRef.current = setInterval(() => {
      setCurrentPositionIndex(prev => {
        const next = prev + 1;
        if (next >= ROUTE_POINTS.length) {
          clearInterval(intervalRef.current);
          return prev;
        }

        // Update signals - turn green when ambulance is within 2 steps
        setSignals(prevSignals =>
          prevSignals.map(signal => {
            const signalRouteIndex = ROUTE_POINTS.findIndex(
              p => Math.abs(p[0] - signal.position[0]) < 0.002 && Math.abs(p[1] - signal.position[1]) < 0.002
            );
            if (signalRouteIndex <= next + 2 && signalRouteIndex >= 0) {
              if (signal.state !== 'green') {
                setSignalsCleared(c => c + 1);
              }
              return { ...signal, state: 'green' };
            }
            return signal;
          })
        );

        // Alert nearby drivers progressively
        setNearbyDrivers(prevDrivers => {
          const alertIndex = Math.floor(next / 3);
          return prevDrivers.map((d, i) => {
            if (i <= alertIndex && !d.alerted) {
              setAlertedCount(c => c + 1);
              return { ...d, alerted: true };
            }
            return d;
          });
        });

        return next;
      });
    }, 1500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [tripActive]);

  const value = {
    tripActive,
    tripStartTime,
    currentPosition,
    currentPositionIndex,
    totalProgress,
    etaMinutes,
    etaSeconds,
    signals,
    nearbyDrivers,
    patientInfo,
    setPatientInfo,
    alertedCount,
    signalsCleared,
    startTrip,
    stopTrip,
    routePoints: ROUTE_POINTS,
    hospitals: HOSPITALS,
  };

  return (
    <EmergencyContext.Provider value={value}>
      {children}
    </EmergencyContext.Provider>
  );
}

export function useEmergency() {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error('useEmergency must be used within EmergencyProvider');
  }
  return context;
}
