<script module lang="ts">
  const BASE_CLASS = "group flex flex-1 items-center gap-2 last:flex-none data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start";
</script>

<script lang="ts">
  import { StepperItem as UiStepperItem } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperItem> = $props();
</script>

<UiStepperItem class={cn(BASE_CLASS, className)} {...rest} />
