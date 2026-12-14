'use client';

interface Props {
  cats: string[];
  active: string;
  onSelect: (cat: string) => void;
  /** id of the grid the buttons control */
  controls: string;
}

export function FilterBar({ cats, active, onSelect, controls }: Props) {
  return (
    <div className="filters" role="group" aria-label="تصفية حسب الفئة" aria-controls={controls}>
      {cats.map((c) => (
        <button key={c} type="button" aria-pressed={c === active} onClick={() => onSelect(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}

export function FilterEmpty({ show, children }: { show: boolean; children: string }) {
  return (
    <p className="filter-empty" style={{ display: show ? 'block' : 'none' }}>
      {children}
    </p>
  );
}
