import { X } from 'lucide-react';
import type { VesselType, VesselStatus } from '../types/vessel';

interface Filters {
  nations: string[];
  types: string[];
  statuses: string[];
}

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  allNations: string[];
  onClose: () => void;
}

const ALL_TYPES: { value: VesselType; label: string }[] = [
  { value: 'carrier',    label: 'Carrier' },
  { value: 'destroyer',  label: 'Destroyer' },
  { value: 'frigate',    label: 'Frigate' },
  { value: 'submarine',  label: 'Submarine' },
  { value: 'cruiser',    label: 'Cruiser' },
  { value: 'amphibious', label: 'Amphibious' },
  { value: 'patrol',     label: 'Patrol' },
  { value: 'support',    label: 'Support' },
];

const ALL_STATUSES: { value: VesselStatus; label: string; color: string }[] = [
  { value: 'underway', label: 'Underway',  color: 'text-green-400' },
  { value: 'anchored', label: 'Anchored',  color: 'text-yellow-400' },
  { value: 'alert',    label: 'Alert',     color: 'text-red-400' },
  { value: 'dark',     label: 'Signal Dark', color: 'text-gray-400' },
];

function toggle<T extends string>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];
}

export default function FilterPanel({ filters, onChange, allNations, onClose }: Props) {
  return (
    <div className="absolute top-16 left-0 bottom-0 z-[999] w-64 flex flex-col bg-[#0d1526]/96 backdrop-blur border-r border-blue-900/40 animate-slide-right">
      <div className="flex items-center justify-between p-3 border-b border-blue-900/30">
        <span className="text-white font-semibold text-sm">Filters</span>
        <button onClick={onClose} className="p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-white touch-manipulation">
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-5">
        {/* Status */}
        <Section title="Status">
          {ALL_STATUSES.map(s => (
            <Chip
              key={s.value}
              label={s.label}
              active={filters.statuses.includes(s.value)}
              colorClass={s.color}
              onClick={() => onChange({ ...filters, statuses: toggle(filters.statuses, s.value) })}
            />
          ))}
        </Section>

        {/* Vessel Type */}
        <Section title="Vessel Type">
          {ALL_TYPES.map(t => (
            <Chip
              key={t.value}
              label={t.label}
              active={filters.types.includes(t.value)}
              colorClass="text-blue-300"
              onClick={() => onChange({ ...filters, types: toggle(filters.types, t.value) })}
            />
          ))}
        </Section>

        {/* Nation */}
        <Section title="Nation">
          {allNations.map(n => (
            <Chip
              key={n}
              label={n}
              active={filters.nations.includes(n)}
              colorClass="text-cyan-300"
              onClick={() => onChange({ ...filters, nations: toggle(filters.nations, n) })}
            />
          ))}
        </Section>

        {/* Reset */}
        <button
          onClick={() => onChange({ nations: [], types: [], statuses: [] })}
          className="w-full py-2 rounded-lg border border-blue-700/40 text-blue-400 text-sm hover:bg-blue-900/30 transition touch-manipulation"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">{title}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({ label, active, colorClass, onClick }: { label: string; active: boolean; colorClass: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-2.5 py-1 rounded-full text-xs border transition touch-manipulation
        ${active
          ? `${colorClass} border-current bg-current/10`
          : 'text-gray-500 border-gray-700 hover:border-gray-500'}`}
    >
      {label}
    </button>
  );
}
