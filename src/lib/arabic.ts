/** Arabic-aware normalisation: strip diacritics/tatweel and unify alef, taa marbuta, yaa. */
export const normalize = (text: string) =>
  (text || '')
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/#|_/g, ' ')
    .trim();

/** True when every word of the query appears in the text (after normalisation). */
export const matchesQuery = (text: string, query: string) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = normalize(text);
  return words.every((w) => hay.includes(w));
};
