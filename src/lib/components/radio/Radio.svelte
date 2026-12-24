<!--
@component
`Radio` — 矢印キー移動とフォーム送信に対応するラジオボタン＆グループ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/radio
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-radio--vertical
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const radio = /* @__PURE__ */ tv({
    base: [
      "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-neutral-border-strong bg-neutral-bg transition-colors",
      "hover:border-neutral-fg",
      "data-checked:border-primary-solid",
      "data-disabled:cursor-not-allowed data-disabled:border data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:hover:border-neutral-fg-disabled",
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

  const dot = /* @__PURE__ */ tv({
    base: "rounded-full bg-primary-solid transition-[opacity,scale] duration-150 data-starting-style:scale-50 data-starting-style:opacity-0 data-ending-style:scale-50 data-ending-style:opacity-0 in-data-disabled:bg-neutral-fg-disabled motion-reduce:transition-none",
    variants: {
      size: {
        lg: "size-3",
        md: "size-2.5",
        sm: "size-2",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import {
    Radio as UiRadio,
    RadioIndicator as UiRadioIndicator,
  } from "@ui-sdk/svelte/radio";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    size,
    class: className,
    ...rest
  }: Props<typeof UiRadio, typeof radio> = $props();
</script>

<UiRadio class={cn(radio({ size }), className)} {...rest}>
  <UiRadioIndicator class={dot({ size })} />
</UiRadio>
