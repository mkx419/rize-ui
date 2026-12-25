import { BEST_PRACTICES, type BestPracticeGroup } from "./best-practices.js";
import generatedComponents from "./generated/components.json";
import type { PropRow } from "./types.js";

export type ComponentCategory =
  | "Actions"
  | "Forms"
  | "Layout"
  | "Navigation"
  | "Data Display"
  | "Feedback"
  | "Overlays";

export interface ComponentDemoDef {
  name: string;
  title?: string;
  description?: string;
}

export interface ComponentDocDef {
  slug: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  importCode: string;
  uiSdkSlug?: string;
  demos: ComponentDemoDef[];
  bestPractices?: BestPracticeGroup;
  props?: PropRow[];
}

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  "Actions",
  "Forms",
  "Layout",
  "Navigation",
  "Data Display",
  "Feedback",
  "Overlays",
];

export const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  Actions: "アクション",
  Forms: "フォーム",
  Layout: "レイアウト",
  Navigation: "ナビゲーション",
  "Data Display": "データ表示",
  Feedback: "フィードバック",
  Overlays: "オーバーレイ",
};

export const COMPONENTS_REGISTRY: ComponentDocDef[] = (
  generatedComponents as ComponentDocDef[]
).map((comp) => ({
  ...comp,
  ...(BEST_PRACTICES[comp.slug] ? { bestPractices: BEST_PRACTICES[comp.slug] } : {}),
}));

const BY_SLUG = new Map(COMPONENTS_REGISTRY.map((c) => [c.slug, c]));

export function getComponentDoc(slug: string): ComponentDocDef | undefined {
  return BY_SLUG.get(slug);
}
