<!--
@component
`SelectTrigger` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-select--basic
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const selectTrigger = /* @__PURE__ */ tv({
    base: [
      "inline-flex w-full cursor-pointer items-center justify-between gap-2 rounded-xs border border-neutral-border-strong bg-neutral-bg text-start text-neutral-fg transition-colors",
      "hover:border-neutral-fg",
      "data-open:border-primary-border",
      "data-invalid:border-danger-border",
      "data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled",
    ],
    variants: {
      size: {
        lg: "min-h-12 px-4 py-2.5 text-body",
        md: "min-h-10 px-3 py-2 text-ui",
        sm: "min-h-8 px-2.5 py-1 text-caption",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import { SelectTrigger as UiSelectTrigger } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    size,
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiSelectTrigger, typeof selectTrigger> = $props();
</script>

<UiSelectTrigger class={cn(selectTrigger({ size }), className)} {...rest}>
  {#snippet children(state)}
    <span class="min-w-0 flex-1 truncate">{@render userChildren?.(state)}</span>
    <ChevronDown
      aria-hidden="true"
      class="size-4 shrink-0 text-neutral-fg-muted transition-transform duration-150 in-data-open:rotate-180 motion-reduce:transition-none"
    />
  {/snippet}
</UiSelectTrigger>
