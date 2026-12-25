<!--
@component
`Switch` — 設定の有効／無効を切り替えるスイッチ。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/switch
- Docs: https://mkx419.github.io/rize-ui/components/switch/
-->

<script module lang="ts">
  import { DISABLED_CONTROL } from "#lib/internal/styles.js";
  import { tv } from "#lib/utils.js";

  const switchTrack = /* @__PURE__ */ tv({
    base: [
      "inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-neutral-border-strong bg-neutral-bg-subtle p-0.5 transition-colors",
      "hover:border-neutral-fg",
      "data-checked:not-data-disabled:border-primary-solid data-checked:not-data-disabled:bg-primary-solid",
      "data-invalid:not-data-disabled:border-danger-border",
      DISABLED_CONTROL,
    ],
    variants: {
      /** スイッチのサイズ。 */
      size: {
        lg: "h-7 w-12.5",
        md: "h-6 w-11",
        sm: "h-5 w-9",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });

  const switchThumb = /* @__PURE__ */ tv({
    base: [
      "block rounded-full bg-neutral-fg transition-[translate,background-color] duration-150 motion-reduce:transition-none",
      "data-checked:not-data-disabled:bg-primary-on-solid",
      "data-disabled:bg-neutral-fg-disabled",
    ],
    variants: {
      size: {
        lg: "size-5 data-checked:translate-x-5.5 rtl:data-checked:-translate-x-5.5",
        md: "size-4 data-checked:translate-x-5 rtl:data-checked:-translate-x-5",
        sm: "size-3 data-checked:translate-x-4 rtl:data-checked:-translate-x-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import {
    Switch as UiSwitch,
    SwitchThumb as UiSwitchThumb,
  } from "@ui-sdk/svelte/switch";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    checked = $bindable(),
    size,
    class: className,
    ...rest
  }: Props<typeof UiSwitch, typeof switchTrack> = $props();
</script>

<UiSwitch
  bind:checked
  class={cn(switchTrack({ size }), className)}
  {...rest}
>
  <UiSwitchThumb class={switchThumb({ size })} />
</UiSwitch>
