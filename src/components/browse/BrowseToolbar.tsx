'use client';

import { useId } from 'react';
import { Icon } from '../icons';
import { FilterBar } from './FilterBar';

interface Props {
  cats: string[];
  active: string;
  onSelect: (cat: string) => void;
  query: string;
  onQuery: (q: string) => void;
  controls: string;
  placeholder: string;
  /** Number of items currently shown, announced to screen readers. */
  count: number;
}

/** Category navigation plus an Arabic-aware search box, side by side. */
export function BrowseToolbar({ cats, active, onSelect, query, onQuery, controls, placeholder, count }: Props) {
  const id = useId();
  return (
    <div className="browse-bar">
      <FilterBar cats={cats} active={active} onSelect={onSelect} controls={controls} />
      <div className="browse-search" role="search">
        <label htmlFor={id} className="sr-only">{placeholder}</label>
        <Icon name="search" />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          aria-controls={controls}
          autoComplete="off"
        />
        {query && (
          <button type="button" className="browse-clear" aria-label="مسح البحث" onClick={() => onQuery('')}>
            <Icon name="close" />
          </button>
        )}
      </div>
      <p className="sr-only" role="status" aria-live="polite">{`${count} نتيجة`}</p>
    </div>
  );
}
