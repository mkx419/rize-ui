<script module lang="ts">
  const BASE_CLASS = "inline-flex flex-col gap-1.5 data-disabled:opacity-60";
</script>

<script lang="ts">
  import { NumberInput as UiNumberInput } from "@ui-sdk/svelte/number-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    locale = "ja-JP",
    class: className,
    ...rest
  }: Props<typeof UiNumberInput> = $props();
</script>

<UiNumberInput bind:value {locale} class={cn(BASE_CLASS, className)} {...rest} />
