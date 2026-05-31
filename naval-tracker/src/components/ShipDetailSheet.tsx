import type { Vessel } from '../types/vessel';
import { X, Navigation, Anchor, Zap, Users, FileText } from 'lucide-react';

interface Props {
  vessel: Vessel | null;
  onClose: () => void;
}

const TYPE_LABEL: Record<string, string> = {
  carrier: 'Aircraft Carrier', destroyer: 'Destroyer', frigate: 'Frigate',
  submarine: 'Submarine', cruiser: 'Cruiser', patrol: 'Patrol Vessel',
  amphibious: 'Amphibious Assault', support: 'Support Vessel',
};

const STATUS_STYLE: Record<string, string> = {
  underway: 'bg-green-500/20 text-green-400 border-green-500/30',
  anchored: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  dark:     'bg-gray-500/20 text-gray-400 border-gray-500/30',
  alert:    'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse',
};

export default function ShipDetailSheet({ vessel, onClose }: Props) {
  if (!vessel) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-[1000] md:left-auto md:right-0 md:top-16 md:bottom-0 md:w-80 flex flex-col bg-[#0d1526]/95 backdrop-blur border-t md:border-t-0 md:border-l border-blue-900/40 animate-slide-up md:animate-none">
      {/* Header */}
      <div className="flex items-start justify-between p-4 border-b border-blue-900/30">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{vessel.flag}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full border font-mono uppercase tracking-wide ${STATUS_STYLE[vessel.status]}`}>
              {vessel.status}
            </span>
          </div>
          <h2 className="text-white font-bold text-lg leading-tight truncate">{vessel.name}</h2>
          <p className="text-blue-300 text-sm font-mono">{vessel.hull} · {TYPE_LABEL[vessel.type]}</p>
        </div>
        <button onClick={onClose} className="ml-2 p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white touch-manipulation flex-shrink-0">
          <X size={18} />
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-px bg-blue-900/20 border-b border-blue-900/30">
        <Stat icon={<Navigation size={14} />} label="Heading" value={`${Math.round(vessel.heading)}°`} />
        <Stat icon={<Zap size={14} />} label="Speed" value={`${vessel.speed} kts`} />
        <Stat icon={<Anchor size={14} />} label="Displacement" value={`${vessel.displacement.toLocaleString()}t`} />
        <Stat icon={<Users size={14} />} label="Crew" value={vessel.crew.toLocaleString()} />
      </div>

      {/* Details */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <Row label="Nation" value={`${vessel.flag} ${vessel.nation}`} />
        <Row label="Commissioned" value={vessel.commissioned.toString()} />
        <Row label="Last Seen" value={vessel.lastSeen} highlight={vessel.status === 'dark'} />
        <Row label="Position" value={`${vessel.lat.toFixed(3)}°N, ${vessel.lng.toFixed(3)}°E`} mono />

        {vessel.notes && (
          <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="flex gap-2 text-amber-400">
              <FileText size={14} className="mt-0.5 flex-shrink-0" />
              <p className="text-xs leading-relaxed">{vessel.notes}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-[#0d1526] p-3 flex flex-col gap-1">
      <div className="flex items-center gap-1.5 text-gray-500 text-xs">{icon}{label}</div>
      <span className="text-white font-mono font-semibold text-base">{value}</span>
    </div>
  );
}

function Row({ label, value, highlight, mono }: { label: string; value: string; highlight?: boolean; mono?: boolean }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-500">{label}</span>
      <span className={`${highlight ? 'text-red-400' : 'text-gray-200'} ${mono ? 'font-mono text-xs' : ''}`}>{value}</span>
    </div>
  );
}
