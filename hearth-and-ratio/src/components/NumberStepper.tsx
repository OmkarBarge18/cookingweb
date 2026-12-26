import { Minus, Plus } from 'lucide-react';

interface NumberStepperProps {
  id: string;
  label?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (next: number) => void;
}

export function NumberStepper({
  id,
  label,
  value,
  min = 0,
  max = 9999,
  step = 1,
  unit,
  onChange,
}: NumberStepperProps) {
  const clamp = (n: number) => {
    const rounded = Math.round(n * 100) / 100;
    return Math.max(min, Math.min(max, rounded));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && (
        <label htmlFor={id} className="filter-label" style={{ display: 'block' }}>
          {label}
        </label>
      )}
      <div className="stepper-control">
        <button
          type="button"
          className="stepper-btn"
          aria-label={`Decrease ${label ?? 'value'}`}
          disabled={value <= min}
          onClick={() => onChange(clamp(value - step))}
        >
          <Minus size={15} aria-hidden="true" />
        </button>
        <div className="stepper-input-wrap">
          <input
            id={id}
            type="number"
            className="stepper-input tabular"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const parsed = Number.parseFloat(e.target.value);
              if (Number.isFinite(parsed)) onChange(clamp(parsed));
            }}
          />
          {unit && <span className="stepper-unit">{unit}</span>}
        </div>
        <button
          type="button"
          className="stepper-btn"
          aria-label={`Increase ${label ?? 'value'}`}
          disabled={value >= max}
          onClick={() => onChange(clamp(value + step))}
        >
          <Plus size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
