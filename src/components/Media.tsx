import type { CSSProperties } from 'react';
import { mediaUrl } from '@/lib/media';

interface MediaProps {
  src: string;
  alt: string;
  /** CSS aspect ratio, e.g. "16/10". */
  ratio?: string;
  className?: string;
  /** Above-the-fold image: fetch with high priority instead of lazy loading. */
  priority?: boolean;
}

/**
 * Framed image. If the image fails to load, a global listener (see app/layout)
 * adds `.is-missing` and the CSS shows a patterned panel captioned with the alt text.
 *
 * Images stay on the club CMS, so this uses a plain <img>. To serve optimised
 * AVIF/WebP, swap in next/image here once the media is mirrored (see README).
 */
export function Media({ src, alt, ratio, className = '', priority = false }: MediaProps) {
  const style = ratio ? ({ '--ar': ratio } as CSSProperties) : undefined;
  return (
    <figure className={`media ${className}`.trim()} data-label={alt} style={style}>
      <img
        src={mediaUrl(src)}
        alt={alt}
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
      />
    </figure>
  );
}
