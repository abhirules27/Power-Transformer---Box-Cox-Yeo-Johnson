import { useState, useMemo } from 'react';
import { AlertTriangle, Filter, X, Crosshair } from 'lucide-react';
import MapView from './components/MapView';
import ShipDetailSheet from './components/ShipDetailSheet';
import AlertFeed from './components/AlertFeed';
import FilterPanel from './components/FilterPanel';
import StatsBar from './components/StatsBar';
import { useVesselSimulation } from './hooks/useVesselSimulation';
import type { Vessel } from './types/vessel';

export default function App() {
  const { vessels, alerts, lastUpdate } = useVesselSimulation();
  const [selected, setSelected] = useState<Vessel | null>(null);
  const [showAlerts, setShowAlerts] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ nations: [] as string[], types: [] as string[], statuses: [] as string[] });

  const allNations = useMemo(() => [...new Set(vessels.map(v => v.nation))].sort(), [vessels]);

  const activeAlertCount = alerts.filter(a => a.severity === 'high').length;
  const hasFilters = filters.nations.length + filters.types.length + filters.statuses.length > 0;

  function selectById(id: string) {
    const v = vessels.find(x => x.id === id);
    if (v) { setSelected(v); setShowAlerts(false); }
  }

  return (
    <div className="fixed inset-0 bg-[#070d1a] flex flex-col font-sans">
      {/* Top Bar */}
      <header className="relative z-[1001] flex items-center h-14 px-3 gap-3 bg-[#0a1220]/95 backdrop-blur border-b border-blue-900/40 flex-shrink-0">
        {/* Brand */}
        <div className="flex items-center gap-2 mr-2">
          <div className="w-7 h-7 rounded bg-blue-600/30 border border-blue-500/50 flex items-center justify-center">
            <Crosshair size={14} className="text-blue-400" />
          </div>
          <span className="text-white font-bold text-sm tracking-wide hidden sm:block">NAVSCAN</span>
          <span className="text-blue-500 text-xs font-mono hidden sm:block">GLOBAL</span>
        </div>

        {/* Stats */}
        <div className="flex-1 min-w-0">
          <StatsBar vessels={vessels} lastUpdate={lastUpdate} />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={() => { setShowFilters(p => !p); setShowAlerts(false); }}
            className={`p-2 rounded-lg border touch-manipulation transition
              ${showFilters || hasFilters
                ? 'border-blue-500/60 bg-blue-500/20 text-blue-300'
                : 'border-blue-900/40 hover:bg-white/5 text-gray-400'}`}
          >
            {hasFilters
              ? <X size={16} onClick={(e) => { e.stopPropagation(); setFilters({ nations: [], types: [], statuses: [] }); }} />
              : <Filter size={16} />}
          </button>

          <button
            onClick={() => { setShowAlerts(p => !p); setShowFilters(false); }}
            className={`relative p-2 rounded-lg border touch-manipulation transition
              ${showAlerts
                ? 'border-red-500/60 bg-red-500/20 text-red-300'
                : 'border-blue-900/40 hover:bg-white/5 text-gray-400'}`}
          >
            <AlertTriangle size={16} />
            {activeAlertCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                {activeAlertCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Map layer */}
      <div className="relative flex-1 overflow-hidden">
        <MapView
          vessels={vessels}
          selected={selected}
          onSelect={(v) => { setSelected(v); setShowAlerts(false); setShowFilters(false); }}
          filters={filters}
        />

        {showFilters && (
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            allNations={allNations}
            onClose={() => setShowFilters(false)}
          />
        )}

        {showAlerts && (
          <AlertFeed
            alerts={alerts}
            onSelectVessel={(id) => selectById(id)}
            onClose={() => setShowAlerts(false)}
          />
        )}

        <ShipDetailSheet vessel={selected} onClose={() => setSelected(null)} />

        {/* Legend */}
        <div className="absolute bottom-8 left-3 z-[998] bg-[#0a1220]/80 backdrop-blur border border-blue-900/30 rounded-lg p-2 text-xs space-y-1">
          {[
            { color: '#f59e0b', label: 'Carrier' },
            { color: '#3b82f6', label: 'Destroyer' },
            { color: '#8b5cf6', label: 'Submarine' },
            { color: '#ef4444', label: 'Alert' },
            { color: '#4b5563', label: 'Signal Dark' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
              <span className="text-gray-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
