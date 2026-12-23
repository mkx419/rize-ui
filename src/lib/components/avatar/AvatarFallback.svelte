<script module lang="ts">
  const BASE_CLASS = "flex size-full items-center justify-center bg-primary-bg font-bold text-primary-fg";
</script>

<script lang="ts">
  import { AvatarFallback as UiAvatarFallback } from "@ui-sdk/svelte/avatar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAvatarFallback> = $props();
</script>

<UiAvatarFallback class={cn(BASE_CLASS, className)} {...rest} />
