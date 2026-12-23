import { getContext, setContext } from "svelte";

export type TabsVariant = "underline" | "pill";

const key = Symbol("rize-tabs-variant");

export function setTabsVariant(getVariant: () => TabsVariant) {
  setContext(key, getVariant);
}

export function getTabsVariant(): () => TabsVariant {
  return getContext<(() => TabsVariant) | undefined>(key) ?? (() => "underline");
}
