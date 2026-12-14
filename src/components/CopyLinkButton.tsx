'use client';

import { useState } from 'react';

export function CopyLinkButton() {
  const [label, setLabel] = useState('نسخ الرابط');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel('تم نسخ الرابط');
    } catch {
      setLabel('تعذّر النسخ');
    }
  };
  return (
    <div className="share">
      مشاركة:{' '}
      <button className="btn btn--ghost btn--sm" type="button" onClick={copy}>
        {label}
      </button>
    </div>
  );
}
