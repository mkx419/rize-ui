import type { BundledLanguage, BundledTheme } from "shiki/bundle/web";

export interface CodeBlockThemes {
  light: BundledTheme;
  dark: BundledTheme;
}

export const DEFAULT_CODE_THEMES: CodeBlockThemes = {
  light: "github-light",
  dark: "github-dark",
};

const MAX_CACHE_SIZE = 200;
const highlightCache = new Map<string, string>();

function getCacheKey(code: string, lang: string, themes: CodeBlockThemes): string {
  return `${themes.light}:${themes.dark}:${lang}\0${code}`;
}

export function getCachedHighlight(
  code: string,
  lang = "text",
  themes: CodeBlockThemes = DEFAULT_CODE_THEMES,
): string | null {
  return highlightCache.get(getCacheKey(code, lang, themes)) ?? null;
}

export async function highlightCode(
  code: string,
  lang = "text",
  themes: CodeBlockThemes = DEFAULT_CODE_THEMES,
): Promise<string> {
  const key = getCacheKey(code, lang, themes);
  const cached = highlightCache.get(key);
  if (cached !== undefined) return cached;

  const { bundledLanguages, codeToHtml } = await import("shiki/bundle/web");
  const normalized = lang.trim().toLowerCase();
  const resolvedLang =
    normalized && Object.hasOwn(bundledLanguages, normalized)
      ? (normalized as BundledLanguage)
      : "text";

  const html = await codeToHtml(code, {
    lang: resolvedLang,
    themes: {
      light: themes.light,
      dark: themes.dark,
    },
    defaultColor: false,
  });

  if (highlightCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = highlightCache.keys().next().value;
    if (oldestKey !== undefined) highlightCache.delete(oldestKey);
  }
  highlightCache.set(key, html);
  return html;
}
