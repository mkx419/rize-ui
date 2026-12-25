<!--
@component
`Checkbox` — 単体およびグループ選択・不確定状態に対応するチェックボックス。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/checkbox
- Docs: https://mkx419.github.io/rize-ui/components/checkbox/
-->

<script module lang="ts">
  import { DISABLED_CONTROL } from "#lib/internal/styles.js";
  import { tv } from "#lib/utils.js";

  const checkbox = /* @__PURE__ */ tv({
    base: [
      "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xs border-2 border-neutral-border-strong bg-neutral-bg text-primary-on-solid transition-colors",
      "hover:border-neutral-fg",
      "data-checked:not-data-disabled:border-primary-solid data-checked:not-data-disabled:bg-primary-solid",
      "data-indeterminate:not-data-disabled:border-primary-solid data-indeterminate:not-data-disabled:bg-primary-solid",
      "data-invalid:not-data-disabled:border-danger-border",
      DISABLED_CONTROL,
    ],
    variants: {
      /** チェックボックスのサイズ。 */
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
