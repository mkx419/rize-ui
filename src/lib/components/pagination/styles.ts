import { DISABLED_CONTROL } from "#lib/internal/styles.js";

export const PAGINATION_NAV_BTN =
  "inline-flex min-h-10 cursor-pointer select-none items-center justify-center gap-1 " +
  "rounded-xs border border-neutral-border bg-neutral-bg px-3 text-ui font-medium text-neutral-fg transition-colors " +
  "hover:border-neutral-border-strong hover:bg-neutral-bg-subtle " +
  "data-disabled:font-normal data-disabled:hover:bg-neutral-bg-subtle data-disabled:hover:text-neutral-fg-disabled " +
  DISABLED_CONTROL;
