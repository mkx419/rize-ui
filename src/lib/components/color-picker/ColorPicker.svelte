<!--
@component
`ColorPicker` — スペクトル領域・スライダー・プリセット・テキスト入力を備えたカラーピッカー。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Docs: https://mkx419.github.io/rize-ui/components/color-picker/
-->

<script module lang="ts">
  import { DISABLED_SURFACE } from "#lib/internal/styles.js";

  const BASE_CLASS = `flex w-64 flex-col gap-3 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-3 text-neutral-fg ${DISABLED_SURFACE}`;
</script>

<script lang="ts">
  import { ColorPicker as UiColorPicker } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiColorPicker> = $props();
</script>

<UiColorPicker bind:value class={cn(BASE_CLASS, className)} {...rest} />
