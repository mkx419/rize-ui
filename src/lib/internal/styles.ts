export const DISABLED_SURFACE =
  "data-disabled:border-dashed data-disabled:border-neutral-fg-disabled " +
  "data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-disabled)] " +
  "data-disabled:text-neutral-fg-disabled";

export const DISABLED_INTERACTIVE =
  "data-disabled:pointer-events-none data-disabled:font-normal " + DISABLED_SURFACE;

export const DISABLED_CONTROL =
  "data-disabled:cursor-not-allowed data-disabled:hover:border-neutral-fg-disabled " +
  DISABLED_SURFACE;

export const DISABLED_INPUT =
  "data-disabled:font-normal data-disabled:placeholder:text-neutral-fg-disabled " +
  DISABLED_CONTROL;

export const IN_DISABLED_SURFACE =
  "in-data-disabled:border-dashed in-data-disabled:border-neutral-fg-disabled " +
  "in-data-disabled:bg-neutral-bg-subtle in-data-disabled:[background-image:var(--pattern-hatch-disabled)]";

export const IN_DISABLED_CONTROL =
  "in-data-disabled:cursor-not-allowed in-data-disabled:font-normal " +
  "in-data-disabled:text-neutral-fg-disabled in-data-disabled:hover:border-neutral-fg-disabled " +
  IN_DISABLED_SURFACE;

export const POPUP_MOTION =
  "origin-(--transform-origin) transition-[opacity,scale,translate] duration-150 ease-out " +
  "motion-reduce:transition-none " +
  "data-starting-style:scale-96 data-starting-style:opacity-0 " +
  "data-[side=bottom]:data-starting-style:-translate-y-1 " +
  "data-[side=top]:data-starting-style:translate-y-1 " +
  "data-ending-style:scale-96 data-ending-style:opacity-0";

export const POPUP_LIST_CONTENT =
  "flex min-w-(--anchor-width) max-h-(--available-height) flex-col gap-1 overflow-y-auto " +
  "rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated p-1.5 text-neutral-fg " +
  "[&_[role=listbox]]:flex [&_[role=listbox]]:flex-col [&_[role=listbox]]:gap-1 " +
  "[&_[role=group]]:flex [&_[role=group]]:flex-col [&_[role=group]]:gap-1 " +
  POPUP_MOTION;

export const POPUP_CARD_CONTENT =
  "rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated text-neutral-fg " +
  POPUP_MOTION;

export const POPUP_ITEM =
  "flex min-h-9 cursor-pointer select-none items-center justify-between gap-2 " +
  "rounded-xs border border-transparent px-2.5 py-1.5 text-ui text-neutral-fg outline-none transition-colors " +
  "data-highlighted:bg-neutral-bg-subtle " +
  "data-selected:not-data-disabled:font-medium data-selected:not-data-disabled:text-primary-fg " +
  DISABLED_INTERACTIVE;

export const SELECTABLE_ITEM =
  "flex min-h-9 cursor-pointer select-none items-center justify-between gap-2 " +
  "rounded-xs border border-transparent px-2.5 py-1.5 text-ui text-neutral-fg outline-none transition-colors " +
  "data-highlighted:bg-neutral-bg-subtle " +
  "data-selected:not-data-disabled:bg-primary-bg data-selected:not-data-disabled:font-bold data-selected:not-data-disabled:text-primary-fg " +
  DISABLED_INTERACTIVE;

export const POPUP_EMPTY =
  "text-center text-ui text-neutral-fg-muted data-empty:px-3 data-empty:py-6";

export const POPUP_GROUP_LABEL = "px-2.5 py-1.5 text-caption font-bold text-neutral-fg-muted";

export const POPUP_SEPARATOR = "my-1 h-px bg-neutral-border";

export const TEXT_INPUT_BOX =
  "min-h-10 w-full rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 py-2 " +
  "text-ui text-neutral-fg transition-colors placeholder:text-neutral-fg-muted " +
  "hover:border-neutral-fg " +
  "focus-visible:border-primary-border " +
  "data-invalid:not-data-disabled:border-danger-border " +
  DISABLED_INPUT;

export const COMPOSITE_INPUT_FOCUS =
  "has-[:focus-visible]:border-primary-border " +
  "has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring " +
  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-bg";

export const COMPOSITE_INPUT_FOCUS_INPUT =
  "has-[input:focus-visible]:border-primary-border " +
  "has-[input:focus-visible]:outline-[2.5px] has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus-ring " +
  "has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-neutral-bg";

export const COMPOSITE_INPUT_BOX =
  "inline-flex min-h-10 items-center rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 " +
  "text-ui text-neutral-fg transition-colors " +
  "hover:border-neutral-fg " +
  "data-invalid:not-data-disabled:border-danger-border " +
  "data-disabled:font-normal " +
  DISABLED_CONTROL +
  " " +
  IN_DISABLED_CONTROL +
  " " +
  COMPOSITE_INPUT_FOCUS;

export const FIELD_LABEL_BLOCK = "mb-1.5 block text-ui font-bold text-neutral-fg";

export const BAR_TRACK =
  "relative h-2.5 w-full overflow-hidden rounded-xs border border-neutral-border bg-neutral-bg-subtle";

export const MODAL_BACKDROP =
  "fixed inset-0 bg-overlay-backdrop transition-opacity duration-200 " +
  "motion-reduce:transition-none " +
  "data-starting-style:opacity-0 " +
  "data-ending-style:opacity-0 data-ending-style:duration-150";

export const MODAL_CONTENT =
  "fixed inset-0 m-auto flex h-fit max-h-[calc(100dvh-32px)] flex-col gap-4 overflow-y-auto " +
  "rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated p-6 text-neutral-fg " +
  "transition-[opacity,scale,translate] duration-200 ease-out motion-reduce:transition-none " +
  "data-starting-style:translate-y-2 data-starting-style:scale-96 data-starting-style:opacity-0 " +
  "data-ending-style:translate-y-2 data-ending-style:scale-96 data-ending-style:opacity-0 data-ending-style:duration-150";

export const MODAL_CLOSE_BTN =
  "absolute top-4 end-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-xs " +
  "text-neutral-fg-muted transition-colors " +
  "hover:bg-neutral-bg-subtle hover:text-neutral-fg";

export const MODAL_HEADER = "flex flex-col gap-1.5 pe-8";

export const MODAL_TITLE = "text-heading font-bold text-neutral-fg";

export const MODAL_DESCRIPTION = "text-ui text-neutral-fg-muted";

export const MODAL_FOOTER = "flex flex-wrap items-center justify-end gap-2 pt-1";

export const CALENDAR_NAV_BTN =
  "inline-flex size-8 cursor-pointer items-center justify-center rounded-xs border border-transparent " +
  "text-neutral-fg transition-colors hover:bg-neutral-bg-subtle " +
  DISABLED_INTERACTIVE;

export const CALENDAR_DAY_CELL =
  "size-9 cursor-pointer rounded-xs border border-transparent p-0 text-center align-middle " +
  "text-ui tabular-nums text-neutral-fg transition-colors " +
  "not-data-selected:hover:bg-neutral-bg-subtle " +
  "data-today:not-data-disabled:font-bold data-today:not-data-disabled:ring-1 data-today:not-data-disabled:ring-inset data-today:not-data-disabled:ring-primary-border " +
  "data-outside:text-neutral-fg-disabled " +
  "data-preview:not-data-selected:not-data-disabled:bg-primary-bg/60 data-preview:not-data-selected:not-data-disabled:text-primary-fg " +
  "data-preview:not-data-range-start:not-data-range-end:rounded-none " +
  "data-selected:not-data-disabled:not-data-range-middle:bg-primary-solid data-selected:not-data-disabled:not-data-range-middle:font-bold data-selected:not-data-disabled:not-data-range-middle:text-primary-on-solid " +
  "data-range-middle:not-data-disabled:rounded-none data-range-middle:not-data-disabled:bg-primary-bg data-range-middle:not-data-disabled:font-normal data-range-middle:not-data-disabled:text-primary-fg " +
  "data-range-start:not-data-range-end:rounded-e-none " +
  "data-range-end:not-data-range-start:rounded-s-none " +
  DISABLED_INTERACTIVE;

export const CALENDAR_WEEKDAY =
  "size-9 pb-1 text-center text-caption font-medium text-neutral-fg-muted";
