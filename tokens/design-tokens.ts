export type ColorValueDef =
  | { kind: "oklch"; l: number; c: number; h: number | "none" }
  | { kind: "ref"; token: string }
  | { kind: "mix"; a: string; pct: number; b: string }
  | {
      kind: "mix-raw";
      color: { l: number; c: number; h: number | "none" };
      pct: number;
      b: "transparent";
    };

export interface ColorTokenMeta {
  token: string;
  group: "neutral" | "overlay" | "primary" | "danger" | "warning" | "success" | "info" | "chart";
  role?: string;
  swatchClass?: string;
  showInDocs?: boolean;
}

export interface ContrastPairDef {
  name: string;
  sample: string;
  fgToken: string;
  bgToken: string;
  boxClass: string;
  minAbsLc: number;
}

export interface TypographyScaleDef {
  id: "display" | "heading" | "subhead" | "body" | "ui" | "caption";
  cls: string;
  rem: string;
  px: number;
  lineHeight: string;
  letterSpacing: string;
  weightClass: "font-bold" | "font-normal";
  usage: string;
}

export interface TypographyWeightDef {
  cls: "font-normal" | "font-medium" | "font-bold";
  value: string;
  role: string;
}

const oklch = (l: number, c: number, h: number | "none"): ColorValueDef => ({
  kind: "oklch",
  l,
  c,
  h,
});
const ref = (token: string): ColorValueDef => ({ kind: "ref", token });
const mix = (a: string, pct: number, b: string): ColorValueDef => ({
  kind: "mix",
  a,
  pct,
  b,
});

export const COLOR_TOKEN_META: ColorTokenMeta[] = [
  {
    token: "neutral-bg",
    group: "neutral",
    role: "基本背景",
    swatchClass: "bg-neutral-bg border-neutral-border",
    showInDocs: true,
  },
  {
    token: "neutral-bg-elevated",
    group: "neutral",
    role: "カード・浮き面背景",
    swatchClass: "bg-neutral-bg-elevated border-neutral-border",
  },
  {
    token: "neutral-bg-subtle",
    group: "neutral",
    role: "補助面・テーブルヘッダー",
    swatchClass: "bg-neutral-bg-subtle border-neutral-border",
    showInDocs: true,
  },
  { token: "neutral-bg-subtle-hover", group: "neutral" },
  {
    token: "neutral-fg",
    group: "neutral",
    role: "本文・見出しテキスト",
    swatchClass: "bg-neutral-fg border-transparent",
    showInDocs: true,
  },
  {
    token: "neutral-fg-muted",
    group: "neutral",
    role: "補足・説明テキスト",
    swatchClass: "bg-neutral-fg-muted border-transparent",
    showInDocs: true,
  },
  { token: "neutral-fg-disabled", group: "neutral" },
  {
    token: "neutral-border",
    group: "neutral",
    role: "区切り線・カード枠線",
    swatchClass: "bg-neutral-border border-transparent",
    showInDocs: true,
  },
  {
    token: "neutral-border-strong",
    group: "neutral",
    role: "入力欄・操作枠線",
    swatchClass: "bg-neutral-border-strong border-transparent",
    showInDocs: true,
  },
  { token: "overlay-backdrop", group: "overlay" },
  {
    token: "focus-ring",
    group: "overlay",
    role: "フォーカスリング",
    swatchClass: "bg-focus-ring border-transparent",
    showInDocs: true,
  },
  {
    token: "primary-solid",
    group: "primary",
    role: "主要アクション（塗）",
    swatchClass: "bg-primary-solid border-transparent",
    showInDocs: true,
  },
  { token: "primary-solid-hover", group: "primary" },
  { token: "primary-solid-active", group: "primary" },
  {
    token: "primary-bg",
    group: "primary",
    role: "主要アクション（薄背景）",
    swatchClass: "bg-primary-bg border-primary-border/30",
    showInDocs: true,
  },
  { token: "primary-bg-hover", group: "primary" },
  {
    token: "primary-fg",
    group: "primary",
    role: "主要リンク・強調テキスト",
    swatchClass: "bg-primary-fg border-transparent",
    showInDocs: true,
  },
  { token: "primary-on-solid", group: "primary" },
  { token: "primary-border", group: "primary" },
  {
    token: "danger-solid",
    group: "danger",
    role: "破壊的操作・エラー（塗）",
    swatchClass: "bg-danger-solid border-transparent",
    showInDocs: true,
  },
  { token: "danger-solid-hover", group: "danger" },
  { token: "danger-solid-active", group: "danger" },
  {
    token: "danger-bg",
    group: "danger",
    role: "エラー通知（薄背景）",
    swatchClass: "bg-danger-bg border-danger-border/30",
    showInDocs: true,
  },
  { token: "danger-bg-hover", group: "danger" },
  {
    token: "danger-fg",
    group: "danger",
    role: "エラーテキスト",
    swatchClass: "bg-danger-fg border-transparent",
    showInDocs: true,
  },
  { token: "danger-on-solid", group: "danger" },
  { token: "danger-border", group: "danger" },
  {
    token: "warning-solid",
    group: "warning",
    role: "注意・警告（塗）",
    swatchClass: "bg-warning-solid border-transparent",
    showInDocs: true,
  },
  {
    token: "warning-bg",
    group: "warning",
    role: "警告通知（薄背景）",
    swatchClass: "bg-warning-bg border-warning-border/40",
    showInDocs: true,
  },
  { token: "warning-fg", group: "warning" },
  { token: "warning-on-solid", group: "warning" },
  { token: "warning-border", group: "warning" },
  {
    token: "success-solid",
    group: "success",
    role: "完了・成功（塗）",
    swatchClass: "bg-success-solid border-transparent",
    showInDocs: true,
  },
  {
    token: "success-bg",
    group: "success",
    role: "成功通知（薄背景）",
    swatchClass: "bg-success-bg border-success-border/30",
    showInDocs: true,
  },
  { token: "success-fg", group: "success" },
  { token: "success-on-solid", group: "success" },
  { token: "success-border", group: "success" },
  {
    token: "info-solid",
    group: "info",
    role: "情報・案内（塗）",
    swatchClass: "bg-info-solid border-transparent",
    showInDocs: true,
  },
  {
    token: "info-bg",
    group: "info",
    role: "情報通知（薄背景）",
    swatchClass: "bg-info-bg border-info-border/30",
    showInDocs: true,
  },
  { token: "info-fg", group: "info" },
  { token: "info-on-solid", group: "info" },
  { token: "info-border", group: "info" },
  { token: "chart-1", group: "chart" },
  { token: "chart-2", group: "chart" },
  { token: "chart-3", group: "chart" },
  { token: "chart-4", group: "chart" },
  { token: "chart-5", group: "chart" },
  { token: "chart-6", group: "chart" },
  { token: "chart-7", group: "chart" },
  { token: "chart-8", group: "chart" },
  { token: "chart-other", group: "chart" },
];

export const LIGHT_COLORS: Record<string, ColorValueDef> = {
  "neutral-bg": oklch(1, 0, "none"),
  "neutral-bg-elevated": oklch(1, 0, "none"),
  "neutral-bg-subtle": oklch(0.965, 0.004, 260),
  "neutral-bg-subtle-hover": oklch(0.935, 0.006, 260),
  "neutral-fg": oklch(0.22, 0.008, 260),
  "neutral-fg-muted": oklch(0.48, 0.01, 260),
  "neutral-fg-disabled": oklch(0.64, 0.008, 260),
  "neutral-border": oklch(0.88, 0.008, 260),
  "neutral-border-strong": oklch(0.58, 0.012, 260),

  "overlay-backdrop": {
    kind: "mix-raw",
    color: { l: 0.15, c: 0.01, h: 260 },
    pct: 45,
    b: "transparent",
  },
  "focus-ring": oklch(0.5, 0.2, 260),

  "primary-solid": oklch(0.55, 0.2, 260),
  "primary-solid-hover": mix("primary-solid", 90, "neutral-fg"),
  "primary-solid-active": mix("primary-solid", 78, "neutral-fg"),
  "primary-bg": mix("primary-solid", 11, "neutral-bg"),
  "primary-bg-hover": mix("primary-solid", 19, "neutral-bg"),
  "primary-fg": mix("primary-solid", 65, "neutral-fg"),
  "primary-on-solid": oklch(1, 0, "none"),
  "primary-border": mix("primary-solid", 88, "neutral-fg"),

  "danger-solid": oklch(0.55, 0.22, 25),
  "danger-solid-hover": mix("danger-solid", 90, "neutral-fg"),
  "danger-solid-active": mix("danger-solid", 78, "neutral-fg"),
  "danger-bg": mix("danger-solid", 10, "neutral-bg"),
  "danger-bg-hover": mix("danger-solid", 18, "neutral-bg"),
  "danger-fg": mix("danger-solid", 88, "neutral-fg"),
  "danger-on-solid": oklch(1, 0, "none"),
  "danger-border": ref("danger-solid"),

  "warning-solid": oklch(0.78, 0.155, 80),
  "warning-bg": mix("warning-solid", 14, "neutral-bg"),
  "warning-fg": oklch(0.45, 0.095, 65),
  "warning-on-solid": ref("neutral-fg"),
  "warning-border": oklch(0.64, 0.13, 72),

  "success-solid": oklch(0.52, 0.128, 155),
  "success-bg": mix("success-solid", 11, "neutral-bg"),
  "success-fg": mix("success-solid", 65, "neutral-fg"),
  "success-on-solid": oklch(1, 0, "none"),
  "success-border": ref("success-solid"),

  "info-solid": oklch(0.53, 0.12, 240),
  "info-bg": mix("info-solid", 11, "neutral-bg"),
  "info-fg": mix("info-solid", 65, "neutral-fg"),
  "info-on-solid": oklch(1, 0, "none"),
  "info-border": ref("info-solid"),

  "chart-1": ref("primary-solid"),
  "chart-2": ref("warning-solid"),
  "chart-3": ref("success-solid"),
  "chart-4": ref("danger-solid"),
  "chart-5": oklch(0.55, 0.17, 305),
  "chart-6": oklch(0.64, 0.108, 205),
  "chart-7": oklch(0.58, 0.17, 345),
  "chart-8": oklch(0.72, 0.14, 115),
  "chart-other": ref("neutral-fg-muted"),
};

export const DARK_COLORS: Record<string, ColorValueDef> = {
  "neutral-bg": oklch(0.19, 0.008, 260),
  "neutral-bg-elevated": oklch(0.23, 0.01, 260),
  "neutral-bg-subtle": oklch(0.25, 0.01, 260),
  "neutral-bg-subtle-hover": oklch(0.3, 0.012, 260),
  "neutral-fg": oklch(0.95, 0.004, 260),
  "neutral-fg-muted": oklch(0.8, 0.01, 260),
  "neutral-fg-disabled": oklch(0.56, 0.008, 260),
  "neutral-border": oklch(0.34, 0.01, 260),
  "neutral-border-strong": oklch(0.68, 0.014, 260),

  "overlay-backdrop": {
    kind: "mix-raw",
    color: { l: 0.08, c: 0.01, h: 260 },
    pct: 68,
    b: "transparent",
  },
  "focus-ring": oklch(0.84, 0.082, 250),

  "primary-solid": oklch(0.57, 0.2, 260),
  "primary-solid-hover": mix("primary-solid", 88, "white"),
  "primary-solid-active": mix("primary-solid", 78, "white"),
  "primary-bg": mix("primary-solid", 22, "neutral-bg"),
  "primary-bg-hover": mix("primary-solid", 32, "neutral-bg"),
  "primary-fg": oklch(0.85, 0.072, 260),
  "primary-on-solid": oklch(1, 0, "none"),
  "primary-border": oklch(0.68, 0.15, 260),

  "danger-solid": oklch(0.57, 0.21, 25),
  "danger-solid-hover": mix("danger-solid", 88, "white"),
  "danger-solid-active": mix("danger-solid", 78, "white"),
  "danger-bg": mix("danger-solid", 22, "neutral-bg"),
  "danger-bg-hover": mix("danger-solid", 32, "neutral-bg"),
  "danger-fg": oklch(0.85, 0.075, 25),
  "danger-on-solid": oklch(1, 0, "none"),
  "danger-border": oklch(0.7, 0.16, 25),

  "warning-solid": oklch(0.8, 0.15, 80),
  "warning-bg": mix("warning-solid", 18, "neutral-bg"),
  "warning-fg": oklch(0.87, 0.115, 80),
  "warning-on-solid": ref("neutral-bg"),
  "warning-border": oklch(0.76, 0.14, 80),

  "success-solid": oklch(0.76, 0.135, 155),
  "success-bg": mix("success-solid", 18, "neutral-bg"),
  "success-fg": oklch(0.85, 0.105, 155),
  "success-on-solid": ref("neutral-bg"),
  "success-border": oklch(0.72, 0.13, 155),

  "info-solid": oklch(0.56, 0.12, 240),
  "info-bg": mix("info-solid", 20, "neutral-bg"),
  "info-fg": oklch(0.85, 0.075, 240),
  "info-on-solid": oklch(1, 0, "none"),
  "info-border": oklch(0.68, 0.12, 240),
};

export const CONTRAST_PAIRS: ContrastPairDef[] = [
  {
    name: "Neutral Body",
    sample: "本文テキスト (neutral-fg / neutral-bg)",
    fgToken: "neutral-fg",
    bgToken: "neutral-bg",
    boxClass: "bg-neutral-bg text-neutral-fg border-neutral-border",
    minAbsLc: 90,
  },
  {
    name: "Neutral Muted",
    sample: "補足テキスト (neutral-fg-muted / neutral-bg-subtle)",
    fgToken: "neutral-fg-muted",
    bgToken: "neutral-bg-subtle",
    boxClass: "bg-neutral-bg-subtle text-neutral-fg-muted border-neutral-border",
    minAbsLc: 60,
  },
  {
    name: "Primary Solid",
    sample: "主要アクション (primary-on-solid / primary-solid)",
    fgToken: "primary-on-solid",
    bgToken: "primary-solid",
    boxClass: "bg-primary-solid text-primary-on-solid border-transparent",
    minAbsLc: 60,
  },
  {
    name: "Primary Subtle",
    sample: "強調・リンク (primary-fg / primary-bg)",
    fgToken: "primary-fg",
    bgToken: "primary-bg",
    boxClass: "bg-primary-bg text-primary-fg border-primary-border/30",
    minAbsLc: 60,
  },
  {
    name: "Danger Solid",
    sample: "破壊的操作 (danger-on-solid / danger-solid)",
    fgToken: "danger-on-solid",
    bgToken: "danger-solid",
    boxClass: "bg-danger-solid text-danger-on-solid border-transparent",
    minAbsLc: 60,
  },
  {
    name: "Danger Subtle",
    sample: "エラー通知 (danger-fg / danger-bg)",
    fgToken: "danger-fg",
    bgToken: "danger-bg",
    boxClass: "bg-danger-bg text-danger-fg border-danger-border/30",
    minAbsLc: 60,
  },
  {
    name: "Success Solid",
    sample: "完了・成功 (success-on-solid / success-solid)",
    fgToken: "success-on-solid",
    bgToken: "success-solid",
    boxClass: "bg-success-solid text-success-on-solid border-transparent",
    minAbsLc: 60,
  },
  {
    name: "Warning Solid",
    sample: "注意・警告 (warning-on-solid / warning-solid)",
    fgToken: "warning-on-solid",
    bgToken: "warning-solid",
    boxClass: "bg-warning-solid text-warning-on-solid border-transparent",
    minAbsLc: 60,
  },
  {
    name: "Info Solid",
    sample: "情報・案内 (info-on-solid / info-solid)",
    fgToken: "info-on-solid",
    bgToken: "info-solid",
    boxClass: "bg-info-solid text-info-on-solid border-transparent",
    minAbsLc: 60,
  },
];

export const NON_TEXT_CONTRAST_CHECKS = [
  {
    name: "neutral-border-strong vs neutral-bg",
    fgToken: "neutral-border-strong",
    bgToken: "neutral-bg",
    minAbsLc: 45,
  },
  { name: "focus-ring vs neutral-bg", fgToken: "focus-ring", bgToken: "neutral-bg", minAbsLc: 65 },
] as const;

export const TYPOGRAPHY_SCALES: TypographyScaleDef[] = [
  {
    id: "display",
    cls: "text-display",
    rem: "2rem",
    px: 32,
    lineHeight: "1.4",
    letterSpacing: "0.02em",
    weightClass: "font-bold",
    usage: "ページタイトル・ヒーロー見出し",
  },
  {
    id: "heading",
    cls: "text-heading",
    rem: "1.5rem",
    px: 24,
    lineHeight: "1.45",
    letterSpacing: "0.02em",
    weightClass: "font-bold",
    usage: "セクション見出し・ダイアログタイトル",
  },
  {
    id: "subhead",
    cls: "text-subhead",
    rem: "1.125rem",
    px: 18,
    lineHeight: "1.5",
    letterSpacing: "0.02em",
    weightClass: "font-bold",
    usage: "カードタイトル・サブセクション見出し",
  },
  {
    id: "body",
    cls: "text-body",
    rem: "1rem",
    px: 16,
    lineHeight: "1.7",
    letterSpacing: "0.02em",
    weightClass: "font-normal",
    usage: "本文・説明テキスト・lg コントロール",
  },
  {
    id: "ui",
    cls: "text-ui",
    rem: "0.875rem",
    px: 14,
    lineHeight: "1.5",
    letterSpacing: "0.02em",
    weightClass: "font-normal",
    usage: "ボタン・入力欄・タブ・テーブル・メニュー",
  },
  {
    id: "caption",
    cls: "text-caption",
    rem: "0.75rem",
    px: 12,
    lineHeight: "1.4",
    letterSpacing: "0.02em",
    weightClass: "font-normal",
    usage: "補足注記・タイムスタンプ・sm/xs ボタン",
  },
];

export const TYPOGRAPHY_WEIGHTS: TypographyWeightDef[] = [
  {
    cls: "font-normal",
    value: "400",
    role: "本文・補足文・フォーム入力値・無効状態",
  },
  {
    cls: "font-medium",
    value: "500",
    role: "汎用ボタン（secondary / ghost）・タブ・トグル・ページネーション",
  },
  {
    cls: "font-bold",
    value: "700",
    role: "見出し・フィールドラベル・主要 CTA（primary / danger）",
  },
];
