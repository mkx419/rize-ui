import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";
import { tv } from "#lib/utils.js";

export const buttonVariants = /* @__PURE__ */ tv({
  base: [
    "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 rounded-xs border border-transparent transition-colors",
    "active:not-data-disabled:translate-y-px [[data-slot=button-group]>&]:active:translate-none",
    DISABLED_INTERACTIVE,
    "data-pending:cursor-wait data-pending:opacity-80",
  ],
  variants: {
    variant: {
      primary:
        "bg-primary-solid font-bold text-primary-on-solid hover:bg-primary-solid-hover active:bg-primary-solid-active",
      secondary:
        "border-neutral-border bg-neutral-bg font-medium text-neutral-fg hover:border-neutral-border-strong hover:bg-neutral-bg-subtle",
      subtle:
        "border-neutral-border bg-neutral-bg-subtle/70 font-medium text-neutral-fg hover:border-neutral-border-strong hover:bg-neutral-bg-subtle",
      ghost: "bg-transparent font-medium text-neutral-fg hover:bg-neutral-bg-subtle",
      danger:
        "bg-danger-solid font-bold text-danger-on-solid hover:bg-danger-solid-hover active:bg-danger-solid-active",
      "danger-outline":
        "border-danger-border/45 bg-neutral-bg font-medium text-danger-fg hover:border-danger-border hover:bg-danger-bg",
    },
    size: {
      lg: "min-h-12 px-6 py-2.5 text-body",
      md: "min-h-10 px-4.5 py-2 text-ui",
      sm: "min-h-8 px-3 py-1.5 text-caption",
      xs: "h-7 px-2.5 text-caption",
      "icon-lg": "size-12 p-0 text-body",
      icon: "size-10 p-0 text-ui",
      "icon-sm": "size-8 p-0 text-caption",
      "icon-xs": "size-7 p-0 text-caption",
    },
  },
  defaultVariants: {
    variant: "secondary",
    size: "md",
  },
});
