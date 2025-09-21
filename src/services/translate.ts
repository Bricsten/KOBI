// Lightweight translation helper with localStorage cache using MyMemory API
// Note: For production, replace with a paid provider (DeepL, Google) and secure keys.

type TranslationCache = Record<string, string>;

const CACHE_KEY = 'translationCacheV1';

function getCache(): TranslationCache {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setCache(cache: TranslationCache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore
  }
}

export async function translateText(text: string, from: string, to: string): Promise<string> {
  if (!text) return text;
  if (from === to) return text;

  const key = `${from}|${to}|${text}`;
  const cache = getCache();
  if (cache[key]) return cache[key];

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(from)}|${encodeURIComponent(to)}`;
    const res = await fetch(url);
    const data = await res.json();
    const translated = data?.responseData?.translatedText || text;
    cache[key] = translated;
    setCache(cache);
    return translated;
  } catch (e) {
    return text;
  }
}

export async function translateObjectFields<T extends Record<string, any>>(obj: T, fields: (keyof T)[], from: string, to: string): Promise<T> {
  const copy: T = { ...obj };
  await Promise.all(
    fields.map(async (field) => {
      const value = obj[field];
      if (typeof value === 'string') {
        copy[field] = await translateText(value, from, to) as any;
      }
    })
  );
  return copy;
}


