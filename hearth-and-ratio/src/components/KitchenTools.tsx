import { useState } from 'react';
import { Timer } from 'lucide-react';
import { CORE_RATIOS, DENSITY_TABLE, TEMP_GUIDE } from '../data/reference';
import { NumberStepper } from './NumberStepper';

interface KitchenToolsProps {
  onStartTimer: (label: string, seconds: number) => void;
}

export function KitchenTools({ onStartTimer }: KitchenToolsProps) {
  const [ingredientIdx, setIngredientIdx] = useState(1);
  const [cups, setCups] = useState('2');
  const [flourGrams, setFlourGrams] = useState('500');
  const [hydration, setHydration] = useState('75');
  const [tempUnit, setTempUnit] = useState<'F' | 'C'>('F');
  const [customMinutes, setCustomMinutes] = useState('15');
  const [customLabel, setCustomLabel] = useState('Rest dough / sauce');

  const density = DENSITY_TABLE[ingredientIdx];
  const parsedCups = Math.max(0, Number.parseFloat(cups) || 0);
  const convertedGrams = Math.round(parsedCups * density.gramsPerCup);

  const flourVal = Math.max(0, Number.parseFloat(flourGrams) || 0);
  const hydVal = Math.max(35, Math.min(110, Number.parseFloat(hydration) || 65));
  const waterVal = Math.round((flourVal * hydVal) / 100);
  const saltVal = Math.round(flourVal * 0.02 * 10) / 10;
  const yeastVal = Math.round(flourVal * 0.008 * 10) / 10;

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2>Kitchen Workbench</h2>
            <p className="section-desc">
              Density-aware volume-to-weight conversions, baker&rsquo;s percentage hydration math,
              core ratios, target internal temperatures, and custom timers.
            </p>
          </div>
        </div>

        <div className="tools-grid">
          <div className="panel-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Volume to Weight Converter</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: 16 }}>
              One cup of bread flour weighs far less than a cup of honey. Select the ingredient first.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label htmlFor="conv-ingredient" className="filter-label" style={{ display: 'block', marginBottom: 4 }}>
                  Ingredient
                </label>
                <select
                  id="conv-ingredient"
                  className="select"
                  value={ingredientIdx}
                  onChange={(e) => setIngredientIdx(Number(e.target.value))}
                >
                  {DENSITY_TABLE.map((row, idx) => (
                    <option key={row.name} value={idx}>
                      {row.name} ({row.gramsPerCup} g / cup)
                    </option>
                  ))}
                </select>
              </div>

              <NumberStepper
                id="conv-cups"
                label="Volume (US Cups)"
                value={Number.parseFloat(cups) || 0}
                min={0.25}
                max={20}
                step={0.25}
                unit="cups"
                onChange={(n) => setCups(String(n))}
              />

              <div style={{ padding: 16, background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>Exact Mass</span>
                <span className="tabular" style={{ fontSize: '1.7rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {convertedGrams} g
                </span>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Baker&rsquo;s Ratio Dough Scaler</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: 16 }}>
              Adjust flour mass and hydration percentage to scale focaccia, bagels, or pizza dough cleanly.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
              <NumberStepper
                id="flour-grams"
                label="Flour Weight"
                value={Number.parseFloat(flourGrams) || 500}
                min={100}
                max={5000}
                step={50}
                unit="g"
                onChange={(n) => setFlourGrams(String(n))}
              />
              <NumberStepper
                id="hyd-pct"
                label="Hydration"
                value={Number.parseFloat(hydration) || 75}
                min={40}
                max={105}
                step={1}
                unit="%"
                onChange={(n) => setHydration(String(n))}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              <div style={{ padding: 12, background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 700 }}>WATER</div>
                <div className="tabular" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{waterVal}g</div>
              </div>
              <div style={{ padding: 12, background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 700 }}>SALT (2%)</div>
                <div className="tabular" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{saltVal}g</div>
              </div>
              <div style={{ padding: 12, background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 700 }}>YEAST (0.8%)</div>
                <div className="tabular" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{yeastVal}g</div>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 10 }}>
              <h3 style={{ fontSize: '1.35rem' }}>Target Temperatures</h3>
              <div className="seg-group" role="group" aria-label="Temperature scale">
                <button
                  type="button"
                  className={`seg-btn ${tempUnit === 'F' ? 'active' : ''}`}
                  onClick={() => setTempUnit('F')}
                >
                  °F
                </button>
                <button
                  type="button"
                  className={`seg-btn ${tempUnit === 'C' ? 'active' : ''}`}
                  onClick={() => setTempUnit('C')}
                >
                  °C
                </button>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Food / Stage</th>
                    <th>Target</th>
                    <th>Cue</th>
                  </tr>
                </thead>
                <tbody>
                  {TEMP_GUIDE.map((row) => (
                    <tr key={row.item}>
                      <td style={{ fontWeight: 600 }}>{row.item}</td>
                      <td className="tabular" style={{ fontWeight: 700, color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                        {tempUnit === 'F' ? `${row.f}°F` : `${row.c}°C`}
                      </td>
                      <td style={{ color: 'var(--ink-secondary)' }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="panel-card">
              <h3 style={{ fontSize: '1.35rem', marginBottom: 12 }}>Quick Custom Timer</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const mins = Math.max(1, Number.parseFloat(customMinutes) || 1);
                  onStartTimer(customLabel.trim() || 'Kitchen timer', Math.round(mins * 60));
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div>
                  <label htmlFor="timer-label" className="filter-label" style={{ display: 'block', marginBottom: 4 }}>
                    Label
                  </label>
                  <input
                    id="timer-label"
                    type="text"
                    className="input"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                  />
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                  <div style={{ flex: 1 }}>
                    <NumberStepper
                      id="timer-mins"
                      label="Minutes"
                      value={Number.parseFloat(customMinutes) || 15}
                      min={1}
                      max={480}
                      step={1}
                      unit="min"
                      onChange={(n) => setCustomMinutes(String(n))}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    <Timer size={16} aria-hidden="true" />
                    Start
                  </button>
                </div>
              </form>
            </div>

            <div className="panel-card">
              <h3 style={{ fontSize: '1.35rem', marginBottom: 12 }}>Essential Kitchen Ratios</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {CORE_RATIOS.map((item) => (
                  <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.name}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{item.detail}</div>
                    </div>
                    <span className="tabular" style={{ fontWeight: 700, color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                      {item.ratio}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
