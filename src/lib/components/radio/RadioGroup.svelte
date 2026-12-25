<!--
@component
`RadioGroup` — 矢印キー移動とフォーム送信に対応するラジオボタン＆グループ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/radio
- Docs: https://mkx419.github.io/rize-ui/components/radio/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const radioGroup = /* @__PURE__ */ tv({
    base: "flex gap-3",
    variants: {
      /** ラジオ項目の並び方向。 */
      orientation: {
        vertical: "flex-col",
        horizontal: "flex-row flex-wrap items-center gap-5",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  });
</script>

<script lang="ts">
  import { RadioGroup as UiRadioGroup } from "@ui-sdk/svelte/radio";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    value = $bindable(),
    orientation,
    class: className,
    ...rest
  }: Props<typeof UiRadioGroup, typeof radioGroup> = $props();
</script>

<UiRadioGroup
  bind:value
  class={cn(radioGroup({ orientation }), className)}
  {...rest}
/>
