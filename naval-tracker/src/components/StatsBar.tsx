import type { Vessel } from '../types/vessel';

interface Props {
  vessels: Vessel[];
  lastUpdate: Date;
}

export default function StatsBar({ vessels, lastUpdate }: Props) {
  const underway  = vessels.filter(v => v.status === 'underway').length;
  const dark      = vessels.filter(v => v.status === 'dark').length;
  const alert     = vessels.filter(v => v.status === 'alert').length;
  const carriers  = vessels.filter(v => v.type === 'carrier').length;

  return (
    <div className="flex items-center gap-1 overflow-x-auto scrollbar-none px-1">
      <Pill label="Tracked" value={vessels.length} color="text-cyan-400" />
      <Sep />
      <Pill label="Underway" value={underway} color="text-green-400" />
      <Pill label="Dark" value={dark} color="text-gray-400" />
      {alert > 0 && <Pill label="Alert" value={alert} color="text-red-400 animate-pulse" />}
      <Sep />
      <Pill label="Carriers" value={carriers} color="text-amber-400" />
      <Sep />
      <span className="text-gray-600 text-xs font-mono whitespace-nowrap ml-1">
        {lastUpdate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </span>
    </div>
  );
}

function Pill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-baseline gap-1 whitespace-nowrap px-1">
      <span className={`font-mono font-bold text-sm ${color}`}>{value}</span>
      <span className="text-gray-500 text-xs">{label}</span>
    </div>
  );
}

function Sep() {
  return <span className="text-blue-900 text-sm select-none">|</span>;
}
