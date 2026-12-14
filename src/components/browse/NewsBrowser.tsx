'use client';

import { useState } from 'react';
import { NEWS_CATEGORIES } from '@/content/news';
import type { NewsItem } from '@/content/types';
import { matchesQuery } from '@/lib/arabic';
import { NewsCard } from '../cards/NewsCard';
import { BrowseToolbar } from './BrowseToolbar';
import { FilterEmpty } from './FilterBar';
import { useCategoryFilter } from './useCategoryFilter';

export function NewsBrowser({ items }: { items: NewsItem[] }) {
  const { active, select, matches } = useCategoryFilter(NEWS_CATEGORIES, '#news-grid');
  const [query, setQuery] = useState('');
  const isShown = (n: NewsItem) => matches(n.cat) && matchesQuery(`${n.title} ${n.excerpt} ${n.cat}`, query);
  const shown = items.filter(isShown).length;
  return (
    <>
      <BrowseToolbar
        cats={NEWS_CATEGORIES} active={active} onSelect={select}
        query={query} onQuery={setQuery} controls="news-grid"
        placeholder="ابحث في الأخبار…" count={shown}
      />
      <div className="grid-3" id="news-grid">
        {items.map((n) => <NewsCard key={n.id} item={n} hidden={!isShown(n)} />)}
      </div>
      <FilterEmpty show={shown === 0}>لا توجد أخبار تطابق البحث أو الفئة المختارة ضمن المحتوى المنقول حالياً.</FilterEmpty>
    </>
  );
}
