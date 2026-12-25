<!--
@component
`Slider` — 単一値・範囲選択・キーボード操作に対応するスライダー。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/slider
- Docs: https://mkx419.github.io/rize-ui/components/slider/
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-2 select-none data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:items-center";
</script>

<script lang="ts">
  import { Slider as UiSlider } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    /** 値・単位フォーマットのロケール。 */
    locale = "ja-JP",
    class: className,
    ...rest
  }: Props<typeof UiSlider> = $props();
</script>

<UiSlider bind:value {locale} class={cn(BASE_CLASS, className)} {...rest} />
