<!--
@component
`Checkbox` — 単体・グループ選択と不確定状態に対応するチェックボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/checkbox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-checkbox--single
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const checkbox = /* @__PURE__ */ tv({
    base: [
      "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xs border-2 border-neutral-border-strong bg-neutral-bg text-primary-on-solid transition-colors",
      "hover:border-neutral-fg",
      "data-checked:border-primary-solid data-checked:bg-primary-solid",
      "data-indeterminate:border-primary-solid data-indeterminate:bg-primary-solid",
      "data-invalid:border-danger-border",
      "data-disabled:cursor-not-allowed data-disabled:border data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled",
    ],
    variants: {
      size: {
        lg: "size-6",
        md: "size-5",
        sm: "size-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import Minus from "@lucide/svelte/icons/minus";
  import {
    Checkbox as UiCheckbox,
    CheckboxIndicator as UiCheckboxIndicator,
  } from "@ui-sdk/svelte/checkbox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    checked = $bindable(),
    size,
    class: className,
    ...rest
  }: Props<typeof UiCheckbox, typeof checkbox> = $props();
</script>

<UiCheckbox
  bind:checked
  class={cn(checkbox({ size }), className)}
  {...rest}
>
  <UiCheckboxIndicator
    class="inline-flex items-center justify-center transition-[opacity,scale] duration-150 data-starting-style:scale-50 data-starting-style:opacity-0 data-ending-style:scale-50 data-ending-style:opacity-0 motion-reduce:transition-none"
  >
    {#snippet children(state)}
      {#if state.indeterminate}
        <Minus aria-hidden="true" class="size-3 stroke-[2.75]" />
      {:else}
        <Check aria-hidden="true" class="size-3 stroke-[2.75]" />
      {/if}
    {/snippet}
  </UiCheckboxIndicator>
</UiCheckbox>
