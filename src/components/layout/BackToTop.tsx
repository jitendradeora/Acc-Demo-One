'use client';

import { useEffect, useState } from 'react';
import { Icon } from '../icons';

/**
 * Floating "back to top" button. It only appears once the reader has scrolled
 * past half of the page, so it never competes with the content up front.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(max > 0 && window.scrollY / max >= 0.5);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={`to-top${show ? ' is-on' : ''}`}
      onClick={toTop}
      aria-label="العودة إلى أعلى الصفحة"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <Icon name="up" />
    </button>
  );
}
