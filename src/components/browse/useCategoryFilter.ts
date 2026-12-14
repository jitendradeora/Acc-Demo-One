'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export const ALL = 'الكل';

/** Active category, remembered per page for the session (as the original site did). */
export function useCategoryFilter(cats: string[], group: string) {
  const pathname = usePathname();
  const key = `f:${pathname}${group}`;
  const [active, setActive] = useState(cats[0] ?? ALL);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(key);
      if (saved && cats.includes(saved)) setActive(saved);
    } catch {}
  }, [key, cats]);

  const select = useCallback(
    (cat: string) => {
      setActive(cat);
      try {
        sessionStorage.setItem(key, cat);
      } catch {}
    },
    [key],
  );

  const matches = useCallback((cat: string) => active === ALL || cat === active, [active]);

  return { active, select, matches };
}
