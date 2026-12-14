import { QUOTE } from '@/content/site';

export function PullQuote() {
  return (
    <blockquote className="pull">
      {QUOTE.text}
      <cite>{QUOTE.cite}</cite>
    </blockquote>
  );
}
