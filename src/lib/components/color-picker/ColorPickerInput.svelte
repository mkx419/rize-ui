<!--
@component
`ColorPickerInput` — スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-colorpicker--default
-->

<script module lang="ts">
  import { DISABLED_CONTROL } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "min-h-9 w-full rounded-xs border border-neutral-border-strong bg-neutral-bg px-2.5 py-1.5 " +
    "font-mono text-caption text-neutral-fg transition-colors " +
    "hover:border-neutral-fg " +
    "data-disabled:font-normal " +
    DISABLED_CONTROL;
</script>

<script lang="ts">
  import { ColorPickerInput as UiColorPickerInput } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiColorPickerInput> = $props();
</script>

<UiColorPickerInput class={cn(BASE_CLASS, className)} {...rest} />
