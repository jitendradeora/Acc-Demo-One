'use client';

import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { GALLERY } from '@/content/gallery';
import { mediaUrl } from '@/lib/media';
import { Icon } from '../icons';
import { Media } from '../Media';
import { FilterBar, FilterEmpty } from './FilterBar';
import { useCategoryFilter } from './useCategoryFilter';

/** Filterable grid of album covers (no captions) with a <dialog> lightbox: arrows, counter and thumbnails. */
export function GalleryBrowser() {
  const { active, select, matches } = useCategoryFilter(GALLERY.cats, '#g-grid');
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const visible = GALLERY.items.filter((g) => matches(g.cat));
  const current = visible[index] ?? visible[0];

  const open = (item: (typeof GALLERY.items)[number]) => {
    setIndex(visible.indexOf(item));
    setIsOpen(true);
    dialog.current?.showModal();
  };
  const step = (delta: number) => setIndex((i) => (i + delta + visible.length) % visible.length);

  const onKey = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowLeft') step(1);
    if (e.key === 'ArrowRight') step(-1);
  };
  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialog.current) dialog.current.close();
  };

  const go = (i: number) => setIndex((i + visible.length) % visible.length);

  return (
    <>
      <FilterBar cats={GALLERY.cats} active={active} onSelect={select} controls="g-grid" />
      <div className="g-grid" id="g-grid">
        {GALLERY.items.map((g) => (
          <button
            key={g.title + g.img}
            type="button"
            className="g-item reveal"
            data-cat={g.cat}
            hidden={!matches(g.cat)}
            onClick={() => open(g)}
            aria-label={`عرض الصورة: ${g.title}`}
          >
            <Media src={g.img} alt={g.title} ratio="1/1" />
            <span className="g-zoom" aria-hidden="true"><Icon name="search" /></span>
          </button>
        ))}
      </div>
      <FilterEmpty show={visible.length === 0}>لا توجد ألبومات في هذه الفئة.</FilterEmpty>

      <dialog
        ref={dialog}
        className="lightbox"
        id="lightbox"
        aria-label="عارض الصور"
        onKeyDown={onKey}
        onClick={onBackdrop}
        onClose={() => setIsOpen(false)}
      >
        <div className="lb-top">
          <span className="lb-count" aria-live="polite">{isOpen && `${index + 1} / ${visible.length}`}</span>
          <button className="icon-btn" type="button" aria-label="إغلاق" onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        <div className="lb-stage">
          <button className="lb-nav lb-prev" type="button" aria-label="الصورة السابقة" onClick={() => step(-1)}>
            <Icon name="prev" />
          </button>
          {isOpen && current && (
            // key forces a fresh <figure> per image so a previous load error doesn't stick
            <figure className="media lb-media" data-label={current.title} key={current.img + index}>
              <img src={mediaUrl(current.img)} alt={current.title} />
            </figure>
          )}
          <button className="lb-nav lb-next" type="button" aria-label="الصورة التالية" onClick={() => step(1)}>
            <Icon name="next" />
          </button>
        </div>
        {isOpen && visible.length > 1 && (
          <div className="lb-thumbs" role="group" aria-label="الصور المصغّرة">
            {visible.map((g, i) => (
              <button
                key={g.title + g.img}
                type="button"
                className={i === index ? 'is-current' : undefined}
                aria-label={`الصورة ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
              >
                <Media src={g.img} alt="" ratio="1/1" />
              </button>
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
