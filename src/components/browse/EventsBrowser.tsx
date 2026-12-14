'use client';

import { useState } from 'react';
import { EVENT_CATEGORIES } from '@/content/events';
import type { EventItem } from '@/content/types';
import { matchesQuery } from '@/lib/arabic';
import { EventCard } from '../cards/EventCard';
import { BrowseToolbar } from './BrowseToolbar';
import { FilterEmpty } from './FilterBar';
import { useCategoryFilter } from './useCategoryFilter';

export function EventsBrowser({ events }: { events: EventItem[] }) {
  const { active, select, matches } = useCategoryFilter(EVENT_CATEGORIES, '#ev-grid');
  const [query, setQuery] = useState('');
  const isShown = (ev: EventItem) => matches(ev.cat) && matchesQuery(`${ev.title} ${ev.cat} ${ev.date}`, query);
  const shown = events.filter(isShown).length;
  return (
    <>
      <BrowseToolbar
        cats={EVENT_CATEGORIES} active={active} onSelect={select}
        query={query} onQuery={setQuery} controls="ev-grid"
        placeholder="ابحث في الفعاليات…" count={shown}
      />
      <div className="grid-3" id="ev-grid">
        {events.map((ev) => <EventCard key={ev.id} event={ev} hidden={!isShown(ev)} />)}
      </div>
      <FilterEmpty show={shown === 0}>لا توجد فعاليات تطابق البحث أو الفئة المختارة.</FilterEmpty>
    </>
  );
}
