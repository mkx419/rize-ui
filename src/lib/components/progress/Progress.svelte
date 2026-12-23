<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-1.5";
</script>

<script lang="ts">
  import { Progress as UiProgress } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    locale = "ja-JP",
    class: className,
    ...rest
  }: Props<typeof UiProgress> = $props();
</script>

<UiProgress {locale} class={cn(BASE_CLASS, className)} {...rest} />
