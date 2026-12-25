import Color from "colorjs.io";

import {
  COLOR_TOKEN_META,
  CONTRAST_PAIRS,
  DARK_COLORS,
  LIGHT_COLORS,
  NON_TEXT_CONTRAST_CHECKS,
  TYPOGRAPHY_SCALES,
  TYPOGRAPHY_WEIGHTS,
  type ColorValueDef,
} from "../tokens/design-tokens.js";

export interface ResolvedTokenEntry {
  token: string;
  cssValue: string;
  hex: string;
  inSrgbGamut: boolean;
  isOpaque: boolean;
}

export interface GeneratedTokensJson {
  palette: Array<{
    token: string;
    role: string;
    swatchClass: string;
    lightHex: string;
    darkHex: string;
    lightCss: string;
    darkCss: string;
  }>;
  charts: Array<{
    token: string;
    cls: string;
    lightHex: string;
    darkHex: string;
  }>;
  contrastPairs: Array<{
    name: string;
    sample: string;
    boxClass: string;
    minAbsLc: number;
    target: string;
    lightLc: number;
    darkLc: number;
    lightLcFormatted: string;
    darkLcFormatted: string;
    lightHexPair: string;
    darkHexPair: string;
  }>;
  nonTextChecks: Array<{
    name: string;
    minAbsLc: number;
    lightLc: number;
    darkLc: number;
  }>;
  typography: {
    scales: Array<{
      id: string;
      cls: string;
      size: string;
      rem: string;
      px: number;
      lineHeight: string;
      letterSpacing: string;
      weightClass: string;
      usage: string;
    }>;
    weights: typeof TYPOGRAPHY_WEIGHTS;
  };
}

function formatOklch(l: number, c: number, h: number | "none"): string {
  return `oklch(${l} ${c} ${h})`;
}

function toCssValue(def: ColorValueDef): string {
  switch (def.kind) {
    case "oklch":
      return formatOklch(def.l, def.c, def.h);
    case "ref":
      return `var(--${def.token})`;
    case "mix": {
      const bVal = def.b === "white" || def.b === "transparent" ? def.b : `var(--${def.b})`;
      return `color-mix(in oklab, var(--${def.a}) ${def.pct}%, ${bVal})`;
    }
    case "mix-raw":
      return `color-mix(in oklab, ${formatOklch(def.color.l, def.color.c, def.color.h)} ${def.pct}%, ${def.b})`;
  }
}

function toHex6(color: Color): string {
  const srgb = color.to("srgb").toGamut({ space: "srgb" });
  const r = Math.round(Math.max(0, Math.min(1, srgb.coords[0] ?? 0)) * 255)
    .toString(16)
    .padStart(2, "0");
  const g = Math.round(Math.max(0, Math.min(1, srgb.coords[1] ?? 0)) * 255)
    .toString(16)
    .padStart(2, "0");
  const b = Math.round(Math.max(0, Math.min(1, srgb.coords[2] ?? 0)) * 255)
    .toString(16)
    .padStart(2, "0");
  return `#${r}${g}${b}`.toUpperCase();
}

function formatLc(lc: number): string {
  const rounded = Number(lc.toFixed(1));
  return `Lc ${rounded >= 0 ? "+" : ""}${rounded.toFixed(1)}`;
}

function resolvePalette(
  modeDefs: Record<string, ColorValueDef>,
  fallbackDefs?: Record<string, ColorValueDef>,
): Record<string, { color: Color; entry: ResolvedTokenEntry }> {
  const resolved: Record<string, { color: Color; entry: ResolvedTokenEntry }> = {};

  function resolveOne(name: string): Color {
    if (resolved[name]) return resolved[name].color;
    const def = modeDefs[name] ?? fallbackDefs?.[name];
    if (!def) throw new Error(`Unknown color token: ${name}`);

    let color: Color;
    let isOpaque = true;
    switch (def.kind) {
      case "oklch":
        color = new Color("oklch", [def.l, def.c, def.h === "none" ? 0 : def.h]);
        break;
      case "ref":
        color = resolveOne(def.token).clone();
        break;
      case "mix": {
        const a = resolveOne(def.a);
        if (def.b === "transparent") {
          color = a.clone();
          color.alpha = def.pct / 100;
          isOpaque = false;
        } else {
          const b = def.b === "white" ? new Color("srgb", [1, 1, 1]) : resolveOne(def.b);
          color = a.mix(b, 1 - def.pct / 100, { space: "oklab" });
        }
        break;
      }
      case "mix-raw": {
        const base = new Color("oklch", [
          def.color.l,
          def.color.c,
          def.color.h === "none" ? 0 : def.color.h,
        ]);
        base.alpha = def.pct / 100;
        color = base;
        isOpaque = false;
        break;
      }
    }

    resolved[name] = {
      color,
      entry: {
        token: name,
        cssValue: toCssValue(def),
        hex: toHex6(color),
        inSrgbGamut: color.inGamut("srgb", { epsilon: 0.0005 }),
        isOpaque,
      },
    };
    return color;
  }

  for (const meta of COLOR_TOKEN_META) {
    resolveOne(meta.token);
  }
  return resolved;
}

export function buildTokenArtifacts(): {
  css: string;
  json: GeneratedTokensJson;
  lightResolved: Record<string, ResolvedTokenEntry>;
  darkResolved: Record<string, ResolvedTokenEntry>;
} {
  const lightMap = resolvePalette(LIGHT_COLORS);
  const darkMap = resolvePalette(DARK_COLORS, LIGHT_COLORS);

  const calcLc = (map: typeof lightMap, fg: string, bg: string): number =>
    Number(map[bg]!.color.contrast(map[fg]!.color, "APCA").toFixed(1));

  const contrastPairs = CONTRAST_PAIRS.map((pair) => {
    const lightLc = calcLc(lightMap, pair.fgToken, pair.bgToken);
    const darkLc = calcLc(darkMap, pair.fgToken, pair.bgToken);
    return {
      name: pair.name,
      sample: pair.sample,
      boxClass: pair.boxClass,
      minAbsLc: pair.minAbsLc,
      target: `|Lc| ≥ ${pair.minAbsLc}`,
      lightLc,
      darkLc,
      lightLcFormatted: formatLc(lightLc),
      darkLcFormatted: formatLc(darkLc),
      lightHexPair: `${lightMap[pair.fgToken]!.entry.hex} on ${lightMap[pair.bgToken]!.entry.hex}`,
      darkHexPair: `${darkMap[pair.fgToken]!.entry.hex} on ${darkMap[pair.bgToken]!.entry.hex}`,
    };
  });

  const nonTextChecks = NON_TEXT_CONTRAST_CHECKS.map((check) => ({
    name: check.name,
    minAbsLc: check.minAbsLc,
    lightLc: calcLc(lightMap, check.fgToken, check.bgToken),
    darkLc: calcLc(darkMap, check.fgToken, check.bgToken),
  }));

  const palette = COLOR_TOKEN_META.filter((m) => m.showInDocs).map((m) => ({
    token: m.token,
    role: m.role ?? "",
    swatchClass: m.swatchClass ?? "",
    lightHex: lightMap[m.token]!.entry.hex,
    darkHex: darkMap[m.token]!.entry.hex,
    lightCss: lightMap[m.token]!.entry.cssValue,
    darkCss: darkMap[m.token]!.entry.cssValue,
  }));

  const charts = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
    const token = `chart-${n}`;
    return {
      token,
      cls: `bg-${token}`,
      lightHex: lightMap[token]!.entry.hex,
      darkHex: darkMap[token]!.entry.hex,
    };
  });

  const lightCssLines = COLOR_TOKEN_META.map(
    (m) => `  --${m.token}: ${lightMap[m.token]!.entry.cssValue};`,
  );
  const darkCssLines = Object.keys(DARK_COLORS).map(
    (token) => `  --${token}: ${darkMap[token]!.entry.cssValue};`,
  );
  const themeColorLines = COLOR_TOKEN_META.map((m) => `  --color-${m.token}: var(--${m.token});`);
  const themeTypographyLines = TYPOGRAPHY_SCALES.flatMap((scale) => [
    `  --text-${scale.id}: ${scale.rem};`,
    `  --text-${scale.id}--line-height: ${scale.lineHeight};`,
    `  --text-${scale.id}--letter-spacing: ${scale.letterSpacing};`,
  ]);

  const css = [
    "/* AUTO-GENERATED by scripts/generate-tokens.ts — DO NOT EDIT DIRECTLY. */",
    "/* Source of truth: tokens/design-tokens.ts (OKLCH, sRGB in-gamut, APCA-W3 verified via colorjs.io) */",
    "",
    ":root {",
    "  color-scheme: light;",
    "",
    ...lightCssLines,
    "}",
    "",
    "@variant dark {",
    "  color-scheme: dark;",
    "",
    ...darkCssLines,
    "}",
    "",
    "@theme inline {",
    "  --breakpoint-desktop: 48em;",
    "",
    ...themeColorLines,
    "",
    '  --font-sans: "Local Noto Sans JP", "Noto Sans JP", sans-serif;',
    "  --font-mono:",
    '    "Local Noto Sans Mono", "Local Noto Sans JP", "Noto Sans Mono", "Noto Sans JP", ui-monospace,',
    "    monospace;",
    "",
    ...themeTypographyLines,
    "",
    "  --default-font-family: var(--font-sans);",
    '  --default-font-feature-settings: "palt" 1;',
    "  --default-mono-font-family: var(--font-mono);",
    '  --default-mono-font-feature-settings: "liga" 1, "calt" 1;',
    "  --default-transition-duration: 150ms;",
    "  --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);",
    "}",
    "",
  ].join("\n");

  const json: GeneratedTokensJson = {
    palette,
    charts,
    contrastPairs,
    nonTextChecks,
    typography: {
      scales: TYPOGRAPHY_SCALES.map((s) => ({
        ...s,
        size: `${s.px}px (${s.rem})`,
      })),
      weights: TYPOGRAPHY_WEIGHTS,
    },
  };

  const lightResolved = Object.fromEntries(Object.entries(lightMap).map(([k, v]) => [k, v.entry]));
  const darkResolved = Object.fromEntries(Object.entries(darkMap).map(([k, v]) => [k, v.entry]));

  return { css, json, lightResolved, darkResolved };
}
