<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-10 items-stretch overflow-hidden rounded-md border border-neutral-border-strong bg-neutral-bg transition-colors hover:border-neutral-fg has-[input:focus-visible]:border-primary-border has-[input:focus-visible]:outline-[2.5px] has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus-ring has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-neutral-bg data-invalid:border-danger-border data-disabled:bg-neutral-bg-subtle";
</script>

<script lang="ts">
  import { NumberInputGroup as UiNumberInputGroup } from "@ui-sdk/svelte/number-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiNumberInputGroup> = $props();
</script>

<UiNumberInputGroup class={cn(BASE_CLASS, className)} {...rest} />
