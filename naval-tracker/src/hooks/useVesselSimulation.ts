import { useState, useEffect, useCallback } from 'react';
import type { Vessel, Alert } from '../types/vessel';
import { INITIAL_VESSELS, INITIAL_ALERTS } from '../data/vessels';

const KNOT_TO_DEG_PER_SEC = 0.000005;

export function useVesselSimulation() {
  const [vessels, setVessels] = useState<Vessel[]>(INITIAL_VESSELS);
  const [alerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const tick = useCallback(() => {
    setVessels(prev => prev.map(v => {
      if (v.status === 'anchored' || v.status === 'dark' || v.speed === 0) return v;
      const rad = (v.heading * Math.PI) / 180;
      const dlat = Math.cos(rad) * v.speed * KNOT_TO_DEG_PER_SEC * 3;
      const dlng = Math.sin(rad) * v.speed * KNOT_TO_DEG_PER_SEC * 3;
      // Slight random heading drift
      const dHeading = (Math.random() - 0.5) * 0.4;
      return {
        ...v,
        lat: Math.max(-85, Math.min(85, v.lat + dlat)),
        lng: ((v.lng + dlng + 180) % 360) - 180,
        heading: (v.heading + dHeading + 360) % 360,
        lastSeen: 'Just now',
      };
    }));
    setLastUpdate(new Date());
  }, []);

  useEffect(() => {
    const id = setInterval(tick, 3000);
    return () => clearInterval(id);
  }, [tick]);

  return { vessels, alerts, lastUpdate };
}
