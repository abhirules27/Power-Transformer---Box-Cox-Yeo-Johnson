import type { Vessel, Alert } from '../types/vessel';

export const INITIAL_VESSELS: Vessel[] = [
  // USA
  { id: 'cvn78', name: 'USS Gerald R. Ford', hull: 'CVN-78', nation: 'United States', flag: '🇺🇸', type: 'carrier', status: 'underway', lat: 36.2, lng: -28.5, heading: 95, speed: 18, displacement: 100000, crew: 4660, commissioned: 2017, lastSeen: '2 min ago', notes: 'Strike Group Alpha — North Atlantic patrol' },
  { id: 'cvn77', name: 'USS George H.W. Bush', hull: 'CVN-77', nation: 'United States', flag: '🇺🇸', type: 'carrier', status: 'underway', lat: 23.8, lng: 62.4, heading: 270, speed: 14, displacement: 97000, crew: 5000, commissioned: 2009, lastSeen: '5 min ago' },
  { id: 'ddg89', name: 'USS Mustin', hull: 'DDG-89', nation: 'United States', flag: '🇺🇸', type: 'destroyer', status: 'underway', lat: 22.3, lng: 124.7, heading: 45, speed: 22, displacement: 9200, crew: 281, commissioned: 2003, lastSeen: '1 min ago' },
  { id: 'ddg51', name: 'USS Arleigh Burke', hull: 'DDG-51', nation: 'United States', flag: '🇺🇸', type: 'destroyer', status: 'underway', lat: 54.1, lng: -37.3, heading: 180, speed: 16, displacement: 8315, crew: 276, commissioned: 1991, lastSeen: '3 min ago' },
  { id: 'ssn774', name: 'USS Virginia', hull: 'SSN-774', nation: 'United States', flag: '🇺🇸', type: 'submarine', status: 'dark', lat: 68.4, lng: 15.2, heading: 0, speed: 0, displacement: 7900, crew: 135, commissioned: 2004, lastSeen: '4 hrs ago', notes: 'AIS signal lost — last known position' },
  { id: 'lhd1', name: 'USS Wasp', hull: 'LHD-1', nation: 'United States', flag: '🇺🇸', type: 'amphibious', status: 'anchored', lat: 35.4, lng: 139.6, heading: 0, speed: 0, displacement: 40500, crew: 1208, commissioned: 1989, lastSeen: '10 min ago' },

  // United Kingdom
  { id: 'r08', name: 'HMS Queen Elizabeth', hull: 'R08', nation: 'United Kingdom', flag: '🇬🇧', type: 'carrier', status: 'underway', lat: 48.6, lng: -7.2, heading: 220, speed: 15, displacement: 65000, crew: 1600, commissioned: 2017, lastSeen: '2 min ago' },
  { id: 'd32', name: 'HMS Daring', hull: 'D32', nation: 'United Kingdom', flag: '🇬🇧', type: 'destroyer', status: 'underway', lat: 50.2, lng: -4.8, heading: 180, speed: 12, displacement: 7350, crew: 190, commissioned: 2009, lastSeen: '6 min ago' },
  { id: 's28', name: 'HMS Astute', hull: 'S28', nation: 'United Kingdom', flag: '🇬🇧', type: 'submarine', status: 'dark', lat: 60.1, lng: -5.6, heading: 0, speed: 0, displacement: 7400, crew: 98, commissioned: 2010, lastSeen: '6 hrs ago' },

  // Russia
  { id: 'kuznetsov', name: 'Admiral Kuznetsov', hull: '063', nation: 'Russia', flag: '🇷🇺', type: 'carrier', status: 'anchored', lat: 69.1, lng: 33.4, heading: 0, speed: 0, displacement: 55000, crew: 2626, commissioned: 1990, lastSeen: '30 min ago', notes: 'Murmansk — refit ongoing' },
  { id: 'moskva', name: 'Marshal Ustinov', hull: '055', nation: 'Russia', flag: '🇷🇺', type: 'cruiser', status: 'underway', lat: 43.2, lng: 35.8, heading: 90, speed: 16, displacement: 11490, crew: 510, commissioned: 1986, lastSeen: '8 min ago' },
  { id: 'severodvinsk', name: 'Severodvinsk', hull: 'K-560', nation: 'Russia', flag: '🇷🇺', type: 'submarine', status: 'dark', lat: 72.3, lng: 52.1, heading: 0, speed: 0, displacement: 13800, crew: 90, commissioned: 2013, lastSeen: '12 hrs ago' },
  { id: 'soobrazitelny', name: 'Soobrazitelny', hull: '531', nation: 'Russia', flag: '🇷🇺', type: 'destroyer', status: 'underway', lat: 44.5, lng: 29.1, heading: 135, speed: 20, displacement: 5400, crew: 220, commissioned: 2011, lastSeen: '4 min ago' },

  // China
  { id: 'liaoning', name: 'Liaoning', hull: '16', nation: 'China', flag: '🇨🇳', type: 'carrier', status: 'underway', lat: 22.1, lng: 114.9, heading: 315, speed: 14, displacement: 60000, crew: 2625, commissioned: 2012, lastSeen: '1 min ago' },
  { id: 'shandong', name: 'Shandong', hull: '17', nation: 'China', flag: '🇨🇳', type: 'carrier', status: 'underway', lat: 18.6, lng: 111.2, heading: 270, speed: 16, displacement: 70000, crew: 2000, commissioned: 2019, lastSeen: '3 min ago' },
  { id: 'nanchang', name: 'Nanchang', hull: '101', nation: 'China', flag: '🇨🇳', type: 'destroyer', status: 'underway', lat: 26.4, lng: 125.8, heading: 60, speed: 18, displacement: 12000, crew: 300, commissioned: 2020, lastSeen: '2 min ago' },
  { id: 'hainan', name: 'Hainan', hull: '31', nation: 'China', flag: '🇨🇳', type: 'submarine', status: 'dark', lat: 20.0, lng: 110.3, heading: 0, speed: 0, displacement: 11000, crew: 120, commissioned: 2021, lastSeen: '2 hrs ago' },
  { id: 'changsha', name: 'Changsha', hull: '173', nation: 'China', flag: '🇨🇳', type: 'destroyer', status: 'alert', lat: 24.2, lng: 122.1, heading: 90, speed: 28, displacement: 7500, crew: 280, commissioned: 2015, lastSeen: 'Now', notes: 'High speed — Taiwan Strait proximity' },

  // India
  { id: 'vikramaditya', name: 'INS Vikramaditya', hull: 'R33', nation: 'India', flag: '🇮🇳', type: 'carrier', status: 'underway', lat: 15.2, lng: 71.8, heading: 200, speed: 12, displacement: 45400, crew: 1600, commissioned: 2013, lastSeen: '5 min ago' },
  { id: 'kolkata', name: 'INS Kolkata', hull: 'D63', nation: 'India', flag: '🇮🇳', type: 'destroyer', status: 'underway', lat: 12.9, lng: 80.3, heading: 270, speed: 16, displacement: 7500, crew: 350, commissioned: 2014, lastSeen: '7 min ago' },
  { id: 'chakra', name: 'INS Chakra', hull: 'S73', nation: 'India', flag: '🇮🇳', type: 'submarine', status: 'underway', lat: 9.8, lng: 76.2, heading: 0, speed: 18, displacement: 12000, crew: 110, commissioned: 2012, lastSeen: '9 min ago' },

  // France
  { id: 'cdb', name: 'Charles de Gaulle', hull: 'R91', nation: 'France', flag: '🇫🇷', type: 'carrier', status: 'underway', lat: 43.1, lng: 6.4, heading: 180, speed: 10, displacement: 42500, crew: 1950, commissioned: 2001, lastSeen: '3 min ago' },
  { id: 'forbin', name: 'FS Forbin', hull: 'D620', nation: 'France', flag: '🇫🇷', type: 'destroyer', status: 'underway', lat: 40.8, lng: 9.6, heading: 270, speed: 14, displacement: 7050, crew: 195, commissioned: 2008, lastSeen: '11 min ago' },

  // Japan
  { id: 'izumo', name: 'JS Izumo', hull: 'DDH-183', nation: 'Japan', flag: '🇯🇵', type: 'carrier', status: 'underway', lat: 33.6, lng: 135.8, heading: 90, speed: 14, displacement: 27000, crew: 970, commissioned: 2015, lastSeen: '4 min ago' },
  { id: 'kongo', name: 'JS Kongō', hull: 'DDG-173', nation: 'Japan', flag: '🇯🇵', type: 'destroyer', status: 'underway', lat: 34.8, lng: 136.9, heading: 45, speed: 18, displacement: 9485, crew: 307, commissioned: 1993, lastSeen: '2 min ago' },
  { id: 'oyashio', name: 'JS Oyashio', hull: 'SS-590', nation: 'Japan', flag: '🇯🇵', type: 'submarine', status: 'dark', lat: 39.2, lng: 142.1, heading: 0, speed: 0, displacement: 4000, crew: 70, commissioned: 1998, lastSeen: '5 hrs ago' },

  // Australia
  { id: 'hmasCanberra', name: 'HMAS Canberra', hull: 'L02', nation: 'Australia', flag: '🇦🇺', type: 'amphibious', status: 'underway', lat: -33.8, lng: 151.2, heading: 0, speed: 8, displacement: 27500, crew: 402, commissioned: 2014, lastSeen: '6 min ago' },
  { id: 'hobart', name: 'HMAS Hobart', hull: 'DDG 39', nation: 'Australia', flag: '🇦🇺', type: 'destroyer', status: 'underway', lat: -30.4, lng: 153.6, heading: 45, speed: 16, displacement: 7000, crew: 186, commissioned: 2017, lastSeen: '3 min ago' },

  // Iran
  { id: 'dena', name: 'IRIS Dena', hull: '75', nation: 'Iran', flag: '🇮🇷', type: 'frigate', status: 'underway', lat: 24.6, lng: 58.4, heading: 90, speed: 14, displacement: 1540, crew: 140, commissioned: 2022, lastSeen: '14 min ago' },
  { id: 'sahand', name: 'IRIS Sahand', hull: '74', nation: 'Iran', flag: '🇮🇷', type: 'destroyer', status: 'alert', lat: 26.8, lng: 55.9, heading: 45, speed: 24, displacement: 1540, crew: 140, commissioned: 2018, lastSeen: 'Now', notes: 'Strait of Hormuz — increased speed' },

  // North Korea
  { id: 'hero', name: 'Hero Kim Jong Gak', hull: '823', nation: 'North Korea', flag: '🇰🇵', type: 'frigate', status: 'dark', lat: 39.1, lng: 125.7, heading: 0, speed: 0, displacement: 1640, crew: 180, commissioned: 1968, lastSeen: '18 hrs ago' },
];

export const INITIAL_ALERTS: Alert[] = [
  { id: 'a1', vesselId: 'changsha', vesselName: 'Changsha (173)', type: 'speed', message: 'Vessel exceeding 25 knots in Taiwan Strait proximity zone', time: 'Now', severity: 'high' },
  { id: 'a2', vesselId: 'sahand', vesselName: 'IRIS Sahand (74)', type: 'zone', message: 'Increased speed near Strait of Hormuz chokepoint', time: '2 min ago', severity: 'high' },
  { id: 'a3', vesselId: 'ssn774', vesselName: 'USS Virginia (SSN-774)', type: 'dark', message: 'AIS signal lost — Arctic Circle region', time: '4 hrs ago', severity: 'medium' },
  { id: 'a4', vesselId: 'severodvinsk', vesselName: 'Severodvinsk (K-560)', type: 'dark', message: 'Russian SSGN — 12+ hrs signal dark, Barents Sea', time: '12 hrs ago', severity: 'high' },
  { id: 'a5', vesselId: 'hero', vesselName: 'Hero Kim Jong Gak (823)', type: 'dark', message: 'DPRK vessel — 18+ hrs signal dark, Yellow Sea', time: '18 hrs ago', severity: 'medium' },
  { id: 'a6', vesselId: 'hainan', vesselName: 'Hainan (31)', type: 'dark', message: 'PLAN submarine — 2+ hrs signal dark, South China Sea', time: '2 hrs ago', severity: 'low' },
];
