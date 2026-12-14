'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SITE } from '@/content/site';
import type { SearchEntry } from '@/lib/search-index';
import { isExternal } from '@/lib/routes';
import { Icon } from '../icons';

interface Props {
  open: boolean;
  onClose: () => void;
}

type SearchModule = typeof import('@/lib/search-index');

/** Full-screen search. The index (~25 KB) is code-split and loaded on first open. */
export function SearchOverlay({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [mod, setMod] = useState<SearchModule | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (!mod) import('@/lib/search-index').then(setMod);
    const t = setTimeout(() => input.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open, mod]);

  const hits = useMemo<SearchEntry[]>(
    () => (mod ? mod.search(mod.SEARCH_INDEX, query) : []),
    [mod, query],
  );
  const hasQuery = query.trim() !== '';

  const pick = (q: string) => {
    setQuery(q);
    input.current?.focus();
  };

  return (
    <div
      className={`search${open ? ' is-open' : ''}`}
      id="search"
      aria-hidden={!open}
      inert={!open}
      role="dialog"
      aria-modal="true"
      aria-label="بحث في الموقع"
    >
      <div className="search-inner">
        <button className="icon-btn" type="button" aria-label="إغلاق البحث" onClick={onClose}>
          <Icon name="close" />
        </button>
        <form id="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="sr-only" htmlFor="search-q">بحث</label>
          <input
            ref={input}
            id="search-q"
            type="search"
            placeholder={SITE.searchPlaceholder}
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
        <div className="search-pop">
          <span>عمليات بحث شائعة:</span>
          {SITE.popularSearches.map((p) => (
            <button key={p} type="button" onClick={() => pick(p.replace(/^#/, ''))}>{p}</button>
          ))}
        </div>
        <div className="search-results" id="search-results" aria-live="polite">
          {hasQuery && mod && hits.length === 0 && <p className="search-empty">لا توجد نتائج مطابقة.</p>}
          {hits.map((h) => {
            const inner = (
              <>
                <small>{h.k}{h.d ? ` · ${h.d}` : ''}</small>
                <strong>{h.t}</strong>
              </>
            );
            return isExternal(h.u) ? (
              <a key={h.u + h.t} href={h.u} target="_blank" rel="noopener">{inner}</a>
            ) : (
              <Link key={h.u + h.t} href={h.u} onClick={onClose}>{inner}</Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
