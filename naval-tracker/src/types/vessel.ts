export type VesselType = 'carrier' | 'destroyer' | 'frigate' | 'submarine' | 'cruiser' | 'patrol' | 'amphibious' | 'support';
export type VesselStatus = 'underway' | 'anchored' | 'dark' | 'alert';

export interface Vessel {
  id: string;
  name: string;
  hull: string;
  nation: string;
  flag: string;
  type: VesselType;
  status: VesselStatus;
  lat: number;
  lng: number;
  heading: number;
  speed: number;       // knots
  displacement: number; // tonnes
  crew: number;
  commissioned: number;
  lastSeen: string;
  notes?: string;
}

export interface Alert {
  id: string;
  vesselId: string;
  vesselName: string;
  type: 'dark' | 'zone' | 'speed' | 'unknown';
  message: string;
  time: string;
  severity: 'low' | 'medium' | 'high';
}
