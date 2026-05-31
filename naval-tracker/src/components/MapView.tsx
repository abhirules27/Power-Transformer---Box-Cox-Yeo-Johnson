import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Vessel } from '../types/vessel';

interface Props {
  vessels: Vessel[];
  selected: Vessel | null;
  onSelect: (v: Vessel) => void;
  filters: { nations: string[]; types: string[]; statuses: string[] };
}

const TYPE_COLORS: Record<string, string> = {
  carrier:    '#f59e0b',
  destroyer:  '#3b82f6',
  frigate:    '#06b6d4',
  submarine:  '#8b5cf6',
  cruiser:    '#ec4899',
  patrol:     '#10b981',
  amphibious: '#f97316',
  support:    '#6b7280',
};

function makeIcon(vessel: Vessel, isSelected: boolean): L.DivIcon {
  const color = vessel.status === 'alert' ? '#ef4444'
               : vessel.status === 'dark'  ? '#4b5563'
               : TYPE_COLORS[vessel.type] ?? '#64748b';
  const ring = isSelected ? `<circle cx="14" cy="14" r="12" fill="none" stroke="white" stroke-width="2" opacity="0.9"/>` : '';
  const pulse = (vessel.status === 'alert')
    ? `<circle cx="14" cy="14" r="16" fill="none" stroke="#ef4444" stroke-width="1.5" opacity="0.5" class="pulse-ring"/>`
    : '';

  const shapes: Record<string, string> = {
    carrier:    `<polygon points="14,3 25,11 25,20 3,20 3,11" fill="${color}"/>`,
    destroyer:  `<polygon points="14,3 24,20 4,20" fill="${color}"/>`,
    frigate:    `<polygon points="14,4 22,18 6,18" fill="${color}"/>`,
    submarine:  `<ellipse cx="14" cy="14" rx="10" ry="5" fill="${color}" transform="rotate(${vessel.heading},14,14)"/>`,
    cruiser:    `<polygon points="14,3 26,12 22,24 6,24 2,12" fill="${color}"/>`,
    amphibious: `<rect x="4" y="6" width="20" height="16" rx="3" fill="${color}"/>`,
    patrol:     `<polygon points="14,4 20,16 8,16" fill="${color}" opacity="0.9"/>`,
    support:    `<rect x="6" y="6" width="16" height="16" fill="${color}"/>`,
  };

  const arrow = `<polygon points="14,1 17,7 11,7" fill="white" opacity="0.85" transform="rotate(${vessel.heading},14,14)"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <style>.pulse-ring{animation:pulse 1.4s ease-out infinite}</style>
    <defs><style>@keyframes pulse{0%{transform-origin:14px 14px;transform:scale(1);opacity:.7}100%{transform-origin:14px 14px;transform:scale(1.8);opacity:0}}</style></defs>
    ${pulse}${ring}
    ${shapes[vessel.type] ?? shapes.patrol}
    ${arrow}
  </svg>`;

  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export default function MapView({ vessels, selected, onSelect, filters }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    mapRef.current = L.map(containerRef.current, {
      center: [20, 20],
      zoom: 3,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(mapRef.current);

    L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);

    L.control.attribution({ position: 'bottomleft', prefix: '' })
      .addAttribution('© CartoDB | AIS Simulation')
      .addTo(mapRef.current);

    return () => { mapRef.current?.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const visible = vessels.filter(v => {
      if (filters.nations.length && !filters.nations.includes(v.nation)) return false;
      if (filters.types.length && !filters.types.includes(v.type)) return false;
      if (filters.statuses.length && !filters.statuses.includes(v.status)) return false;
      return true;
    });

    const visibleIds = new Set(visible.map(v => v.id));

    // Remove markers no longer visible
    markersRef.current.forEach((marker, id) => {
      if (!visibleIds.has(id)) { marker.remove(); markersRef.current.delete(id); }
    });

    visible.forEach(vessel => {
      const isSelected = selected?.id === vessel.id;
      const icon = makeIcon(vessel, isSelected);
      const existing = markersRef.current.get(vessel.id);
      if (existing) {
        existing.setLatLng([vessel.lat, vessel.lng]);
        existing.setIcon(icon);
      } else {
        const marker = L.marker([vessel.lat, vessel.lng], { icon })
          .addTo(map)
          .on('click', () => onSelect(vessel));
        markersRef.current.set(vessel.id, marker);
      }
    });
  }, [vessels, selected, filters, onSelect]);

  // Pan to selected vessel
  useEffect(() => {
    if (selected && mapRef.current) {
      mapRef.current.panTo([selected.lat, selected.lng], { animate: true, duration: 0.6 });
    }
  }, [selected?.id]);

  return <div ref={containerRef} className="absolute inset-0" />;
}
