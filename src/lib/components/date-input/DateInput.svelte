<!--
@component
`DateInput` — locale="ja-JP"（YYYY/MM/DD）デフォルトのセグメント日付入力。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/date-input
- Docs: https://mkx419.github.io/rize-ui/components/date-input/
-->

<script module lang="ts">
  import { COMPOSITE_INPUT_FOCUS, DISABLED_CONTROL } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "inline-flex min-h-10 items-center gap-0.5 rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 py-2 " +
    "font-mono text-ui text-neutral-fg transition-colors " +
    "hover:border-neutral-fg " +
    "data-invalid:not-data-disabled:border-danger-border " +
    "data-disabled:font-normal " +
    "[&_[data-slot=date-input-segment]]:rounded-xs [&_[data-slot=date-input-segment]]:px-0.5 [&_[data-slot=date-input-segment]]:py-0.5 " +
    "[&_[data-slot=date-input-segment]]:text-center [&_[data-slot=date-input-segment]]:tabular-nums " +
    "[&_[data-slot=date-input-segment]]:outline-none [&_[data-slot=date-input-segment]]:shadow-none [&_[data-slot=date-input-segment]]:ring-0 " +
    "[&_[data-slot=date-input-segment][data-type=year]]:w-[4.5ch] " +
    "[&_[data-slot=date-input-segment][data-type=month]]:w-[2.6ch] " +
    "[&_[data-slot=date-input-segment][data-type=day]]:w-[2.6ch] " +
    "[&_[data-slot=date-input-segment][data-type=hour]]:w-[2.6ch] " +
    "[&_[data-slot=date-input-segment][data-type=minute]]:w-[2.6ch] " +
    "[&_[data-slot=date-input-segment][data-type=second]]:w-[2.6ch] " +
    "[&_[data-slot=date-input-segment][data-type=dayPeriod]]:w-[3ch] " +
    "[&_[data-slot=date-input-segment]:focus]:bg-primary-solid [&_[data-slot=date-input-segment]:focus]:text-primary-on-solid " +
    "[&_[data-slot=date-input-segment][data-empty]]:text-neutral-fg-muted " +
    "[&_[data-slot=date-input-segment][data-empty]:focus]:text-primary-on-solid " +
    "[&_[data-slot=date-input-segment][data-type=literal]]:w-auto [&_[data-slot=date-input-segment][data-type=literal]]:px-0.5 [&_[data-slot=date-input-segment][data-type=literal]]:text-neutral-fg-muted " +
    COMPOSITE_INPUT_FOCUS +
    " " +
    DISABLED_CONTROL;
</script>

<script lang="ts">
  import { DateInput as UiDateInput } from "@ui-sdk/svelte/date-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    /** 年月日の並び順・区切り文字を決めるロケール。 */
    locale = "ja-JP",
    class: className,
    ...rest
  }: Props<typeof UiDateInput> = $props();
</script>

<UiDateInput bind:value {locale} class={cn(BASE_CLASS, className)} {...rest} />
