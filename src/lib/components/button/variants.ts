import { tv } from "#lib/utils.js";

export const buttonVariants = /* @__PURE__ */ tv({
  base: [
    "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 rounded-xs border border-transparent font-bold transition-colors",
    "active:not-data-disabled:translate-y-px",
    "data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled",
    "data-pending:cursor-wait data-pending:opacity-80",
  ],
  variants: {
    variant: {
      solid: "",
      subtle: "",
      outline: "bg-neutral-bg",
      text: "bg-transparent",
    },
    color: {
      neutral: "",
      primary: "",
      danger: "",
    },
    size: {
      lg: "min-h-12 px-6 py-2.5 text-body",
      md: "min-h-10 px-4.5 py-2 text-ui",
      sm: "min-h-8 px-3 py-1.5 text-caption",
      icon: "size-10 p-0 text-ui",
      "icon-sm": "size-8 p-0 text-caption",
      "icon-lg": "size-12 p-0 text-body",
    },
  },
  compoundVariants: [
    {
      variant: "solid",
      color: "neutral",
      class: [
        "bg-primary-solid text-primary-on-solid",
        "hover:bg-primary-solid-hover active:bg-primary-solid-active",
      ],
    },
    {
      variant: "solid",
      color: "primary",
      class: [
        "bg-primary-solid text-primary-on-solid",
        "hover:bg-primary-solid-hover active:bg-primary-solid-active",
      ],
    },
    {
      variant: "solid",
      color: "danger",
      class: [
        "bg-danger-solid text-danger-on-solid",
        "hover:bg-danger-solid-hover active:bg-danger-solid-active",
      ],
    },
    {
      variant: "subtle",
      color: "neutral",
      class: ["bg-neutral-bg-subtle text-neutral-fg", "hover:bg-neutral-bg-subtle-hover"],
    },
    {
      variant: "subtle",
      color: "primary",
      class: ["bg-primary-bg text-primary-fg", "hover:bg-primary-bg-hover"],
    },
    {
      variant: "subtle",
      color: "danger",
      class: ["bg-danger-bg text-danger-fg", "hover:bg-danger-bg-hover"],
    },
    {
      variant: "outline",
      color: "neutral",
      class: ["border-neutral-border-strong text-neutral-fg", "hover:bg-neutral-bg-subtle"],
    },
    {
      variant: "outline",
      color: "primary",
      class: ["border-primary-border text-primary-fg", "hover:bg-primary-bg"],
    },
    {
      variant: "outline",
      color: "danger",
      class: ["border-danger-border text-danger-fg", "hover:bg-danger-bg"],
    },
    {
      variant: "text",
      color: "neutral",
      class: ["text-neutral-fg", "hover:bg-neutral-bg-subtle"],
    },
    {
      variant: "text",
      color: "primary",
      class: ["text-primary-fg", "hover:bg-primary-bg"],
    },
    {
      variant: "text",
      color: "danger",
      class: ["text-danger-fg", "hover:bg-danger-bg"],
    },
  ],
  defaultVariants: {
    variant: "subtle",
    color: "neutral",
    size: "md",
  },
});
