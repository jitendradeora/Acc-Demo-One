'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV, SITE, SOURCE } from '@/content/site';
import { isExternal, navSection, routes } from '@/lib/routes';
import { Icon } from '../icons';
import { SearchOverlay } from './SearchOverlay';

const LOGO = '/images/acc-logo.webp';

/** Concept bar, sticky header, mobile drawer and the search overlay. */
export function SiteHeader() {
  const pathname = usePathname();
  const active = navSection(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const wasDrawerOpen = useRef(false);

  // Header shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while an overlay is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen || searchOpen ? 'hidden' : '';
  }, [drawerOpen, searchOpen]);

  // Move focus into the drawer on open, back to the menu button on close
  useEffect(() => {
    if (drawerOpen) drawer.current?.querySelector<HTMLElement>('a, button')?.focus();
    else if (wasDrawerOpen.current) menuBtn.current?.focus();
    wasDrawerOpen.current = drawerOpen;
  }, [drawerOpen]);

  // Close overlays after navigating
  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const openSearch = useCallback(() => {
    setDrawerOpen(false);
    setSearchOpen(true);
  }, []);

  // Esc closes everything; "/" opens search (outside form controls)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (e.key === '/' && !['input', 'textarea', 'select'].includes(tag)) {
        e.preventDefault();
        openSearch();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openSearch]);

  const current = (href: string) => (href === active ? 'page' : undefined);

  return (
    <>
      <a className="skip" href="#main">تخطَّ إلى المحتوى</a>
      <div className="concept-bar">
        تصميم مقترح (مفهوم) لإعادة تصميم موقع النادي الثقافي العربي — ليس الموقع الرسمي. المحتوى منقول من{' '}
        <a href={`${SOURCE}/`} target="_blank" rel="noopener">shjarabclub.ae</a>
      </div>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label={`${SITE.name} — الرئيسية`}>
            <img src={LOGO} alt={SITE.logoAlt} width={248} height={155} />
          </Link>
          <nav className="main-nav" aria-label="القائمة الرئيسية">
            <ul className="nav-list">
              {NAV.map((n) => (
                <li key={n.href}>
                  {isExternal(n.href) ? (
                    <a href={n.href} target="_blank" rel="noopener" className="is-ext">
                      {n.label}<Icon name="ext" /><span className="sr-only"> (يفتح في نافذة جديدة)</span>
                    </a>
                  ) : (
                    <Link href={n.href} aria-current={current(n.href)}>{n.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-tools">
            <Link className="btn btn--sm" href={routes.registration}>تسجيل العضوية</Link>
            <button className="icon-btn search-btn" type="button" onClick={openSearch} aria-label="بحث">
              <Icon name="search" />
            </button>
            <button
              ref={menuBtn}
              className="icon-btn menu-btn"
              type="button"
              aria-controls="drawer"
              aria-expanded={drawerOpen}
              aria-label="فتح القائمة"
              onClick={() => setDrawerOpen(true)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={drawer}
        className={`drawer patterned${drawerOpen ? ' is-open' : ''}`}
        id="drawer"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="القائمة"
      >
        <div className="drawer-top">
          <img src={LOGO} alt="" width={248} height={155} />
          <button className="icon-btn" type="button" aria-label="إغلاق القائمة" onClick={() => setDrawerOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="القائمة">
          {NAV.map((n) =>
            isExternal(n.href) ? (
              <a key={n.href} href={n.href} target="_blank" rel="noopener">
                {n.label}
                <span className="sr-only"> (يفتح في نافذة جديدة)</span>
                <Icon name="ext" />
              </a>
            ) : (
              <Link key={n.href} href={n.href} aria-current={current(n.href)}>
                {n.label}
                <Icon name="arrow" />
              </Link>
            ),
          )}
        </nav>
        <div className="drawer-actions">
          <Link className="btn btn--gold" href={routes.registration}>تسجيل العضوية</Link>
          <button className="btn btn--ghost" type="button" onClick={openSearch}>
            <Icon name="search" /> بحث
          </button>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
