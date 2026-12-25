import {
  CATEGORY_LABELS,
  COMPONENT_CATEGORIES,
  COMPONENTS_REGISTRY,
} from "./components-registry.js";
import type { DocRouteHref } from "./paths.js";

export interface DocNavItem {
  title: string;
  href: DocRouteHref;
  summary: string;
  keywords?: string[];
}

export interface DocNavGroup {
  label: string;
  items: DocNavItem[];
}

export const DOC_NAV: DocNavGroup[] = [
  {
    label: "基礎",
    items: [
      {
        title: "はじめに",
        href: "/",
        summary: "インストール・クイックスタート・謝辞",
        keywords: ["introduction", "getting started", "install", "foundations"],
      },
      {
        title: "カラー",
        href: "/foundations/colors/",
        summary: "OKLCH・APCA-W3 にもとづくカラー設計",
        keywords: ["color system", "colors", "oklch", "apca", "hex", "palette", "dark", "色"],
      },
      {
        title: "タイポグラフィ",
        href: "/foundations/typography/",
        summary: "6 段階セマンティックタイプスケール",
        keywords: ["typography", "font", "scale", "weight", "dads", "文字"],
      },
    ],
  },
  ...COMPONENT_CATEGORIES.map((category): DocNavGroup => ({
    label: CATEGORY_LABELS[category],
    items: COMPONENTS_REGISTRY.filter((c) => c.category === category).map((c): DocNavItem => ({
      title: c.name,
      href: `/components/${c.slug}/`,
      summary: c.summary,
      keywords: [c.slug, category.toLowerCase(), CATEGORY_LABELS[category]],
    })),
  })),
];

export const ALL_DOC_ITEMS: DocNavItem[] = DOC_NAV.flatMap((group) => group.items);
