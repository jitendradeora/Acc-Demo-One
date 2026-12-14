import { mediaUrl } from '@/lib/media';

/**
 * Home banner that always shows the whole image, whatever its proportions:
 * the image is contained in a fixed-ratio frame (no layout shift) and the
 * letterbox is filled with a blurred, decorative copy of the same image.
 * If the image fails, the shared `.media.is-missing` fallback panel applies.
 */
export function HeroBanner({ src, alt }: { src: string; alt: string }) {
  const url = mediaUrl(src);
  return (
    <figure className="media" data-label={alt}>
      <img className="bb" src={url} alt="" aria-hidden="true" decoding="async" />
      <img className="fg" src={url} alt={alt} decoding="async" fetchPriority="high" />
    </figure>
  );
}
