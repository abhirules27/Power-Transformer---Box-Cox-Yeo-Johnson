import type { Alert } from '../types/alert';
import { AlertTriangle, EyeOff, MapPin, Zap, HelpCircle, X } from 'lucide-react';

interface Props {
  alerts: Alert[];
  onSelectVessel: (id: string) => void;
  onClose: () => void;
}

const ICON_MAP = {
  dark:    <EyeOff size={14} />,
  zone:    <MapPin size={14} />,
  speed:   <Zap size={14} />,
  unknown: <HelpCircle size={14} />,
};

const SEV_STYLE: Record<string, string> = {
  high:   'border-red-500/40 bg-red-500/10',
  medium: 'border-amber-500/40 bg-amber-500/10',
  low:    'border-blue-500/40 bg-blue-500/10',
};

const SEV_TEXT: Record<string, string> = {
  high: 'text-red-400', medium: 'text-amber-400', low: 'text-blue-400',
};

export default function AlertFeed({ alerts, onSelectVessel, onClose }: Props) {
  return (
    <div className="absolute top-16 right-0 bottom-0 z-[999] w-72 flex flex-col bg-[#0d1526]/96 backdrop-blur border-l border-blue-900/40 animate-slide-left">
      <div className="flex items-center justify-between p-3 border-b border-blue-900/30">
        <div className="flex items-center gap-2 text-red-400">
          <AlertTriangle size={16} />
          <span className="font-semibold text-sm">Active Alerts</span>
          <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{alerts.length}</span>
        </div>
        <button onClick={onClose} className="p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-white touch-manipulation">
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {alerts.map(alert => (
          <button
            key={alert.id}
            onClick={() => onSelectVessel(alert.vesselId)}
            className={`w-full text-left p-3 rounded-lg border ${SEV_STYLE[alert.severity]} hover:brightness-125 transition touch-manipulation`}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <span className={SEV_TEXT[alert.severity]}>{ICON_MAP[alert.type]}</span>
              <span className={`text-xs font-bold uppercase tracking-wide ${SEV_TEXT[alert.severity]}`}>{alert.severity}</span>
              <span className="ml-auto text-gray-500 text-xs">{alert.time}</span>
            </div>
            <p className="text-white text-xs font-semibold mb-0.5">{alert.vesselName}</p>
            <p className="text-gray-400 text-xs leading-snug">{alert.message}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
