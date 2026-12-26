import type { Difficulty } from '../types';

const LEVELS: Record<Difficulty, { cls: string; count: number }> = {
  Beginner: { cls: 'diff-beginner', count: 1 },
  Intermediate: { cls: 'diff-intermediate', count: 2 },
  Advanced: { cls: 'diff-advanced', count: 3 },
  Master: { cls: 'diff-master', count: 4 },
};

export function DifficultyBadge({ level }: { level: Difficulty }) {
  const meta = LEVELS[level];
  return (
    <span className={`diff-badge ${meta.cls}`}>
      <span className="difficulty-bars" aria-hidden="true">
        <span style={{ height: '4px' }} className={meta.count >= 1 ? 'on' : ''} />
        <span style={{ height: '6px' }} className={meta.count >= 2 ? 'on' : ''} />
        <span style={{ height: '9px' }} className={meta.count >= 3 ? 'on' : ''} />
        <span style={{ height: '11px' }} className={meta.count >= 4 ? 'on' : ''} />
      </span>
      {level}
    </span>
  );
}
