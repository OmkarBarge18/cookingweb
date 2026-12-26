import { Pause, Play, RotateCcw, Timer, X } from 'lucide-react';
import { formatClock } from '../data/reference';
import type { ActiveTimer } from '../types';

interface FloatingTimersProps {
  timers: ActiveTimer[];
  onTogglePause: (id: string) => void;
  onReset: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function FloatingTimers({ timers, onTogglePause, onReset, onDismiss }: FloatingTimersProps) {
  if (timers.length === 0) return null;

  return (
    <aside className="timer-dock" aria-label="Active kitchen timers" aria-live="polite">
      {timers.map((t) => (
        <div key={t.id} className={`timer-toast ${t.done ? 'done' : ''}`}>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', opacity: 0.9 }}>
              <Timer size={13} aria-hidden="true" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {t.done ? `Done: ${t.label}` : t.label}
              </span>
            </div>
            <div className="tabular" style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: 2 }}>
              {t.done ? '00:00' : formatClock(t.remainingSeconds)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {!t.done && (
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                style={{ color: 'inherit', padding: '6px' }}
                onClick={() => onTogglePause(t.id)}
                aria-label={t.paused ? `Resume ${t.label}` : `Pause ${t.label}`}
              >
                {t.paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
            )}
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              style={{ color: 'inherit', padding: '6px' }}
              onClick={() => onReset(t.id)}
              aria-label={`Reset ${t.label}`}
            >
              <RotateCcw size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              style={{ color: 'inherit', padding: '6px' }}
              onClick={() => onDismiss(t.id)}
              aria-label={`Dismiss ${t.label}`}
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      ))}
    </aside>
  );
}
