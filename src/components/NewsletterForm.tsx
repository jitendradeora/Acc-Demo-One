'use client';

import { useId, useState, type FormEvent } from 'react';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface Props {
  placeholder: string;
  button: string;
  /** Large band variant (home) vs. compact sidebar variant (articles). */
  compact?: boolean;
  ariaLabel?: string;
}

/** Concept-only newsletter signup: validates and confirms, sends nothing. */
export function NewsletterForm({ placeholder, button, compact = false, ariaLabel }: Props) {
  const id = useId();
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem('email') as HTMLInputElement;
    const value = input.value.trim();
    const ok = EMAIL.test(value);
    setStatus({
      ok,
      text: !value
        ? 'يرجى إدخال بريدك الإلكتروني.'
        : ok
          ? 'شكراً لاشتراكك! (نموذج تجريبي — لم يتم إرسال أي بيانات)'
          : 'يرجى إدخال بريد إلكتروني صحيح.',
    });
    if (ok) form.reset();
    else input.focus();
  };

  return (
    <form className="nl-form" aria-label={ariaLabel} noValidate onSubmit={onSubmit}>
      <div className="nl-row">
      <div className="field">
        <label className="sr-only" htmlFor={id}>البريد الإلكتروني</label>
        <input
          className="input"
          id={id}
          type="email"
          name="email"
          dir="ltr"
          autoComplete="email"
          placeholder={placeholder}
          required={!compact}
          aria-invalid={status && !status.ok ? true : undefined}
          style={{ textAlign: 'right' }}
        />
      </div>
      <button className={compact ? 'btn btn--sm' : 'btn'} type="submit">{button}</button>
      </div>
      <p className={`nl-status${status ? (status.ok ? ' ok' : ' bad') : ''}`} role="status" aria-live="polite">
        {status?.text}
      </p>
    </form>
  );
}
