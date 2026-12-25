import { COMPONENT_CATEGORIES, COMPONENTS_REGISTRY } from "./components-registry.js";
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
    label: "Foundations",
    items: [
      {
        title: "Introduction",
        href: "/",
        summary: "インストール・クイックスタート・謝辞",
        keywords: ["getting started", "install", "はじめに"],
      },
      {
        title: "Color System",
        href: "/foundations/colors/",
        summary: "OKLCH + APCA-W3 カラー設計と Hex コピー",
        keywords: ["oklch", "apca", "hex", "palette", "dark", "色"],
      },
      {
        title: "Typography",
        href: "/foundations/typography/",
        summary: "6 段階セマンティックタイプスケール",
        keywords: ["font", "scale", "weight", "dads", "文字"],
      },
    ],
  },
  ...COMPONENT_CATEGORIES.map((category): DocNavGroup => ({
    label: category,
    items: COMPONENTS_REGISTRY.filter((c) => c.category === category).map((c): DocNavItem => ({
      title: c.name,
      href: `/components/${c.slug}/`,
      summary: c.summary,
      keywords: [c.slug, category.toLowerCase()],
    })),
  })),
];

export const ALL_DOC_ITEMS: DocNavItem[] = DOC_NAV.flatMap((group) => group.items);
