<script module lang="ts">
  const BASE_CLASS = "relative inline-flex items-center";
</script>

<script lang="ts">
  import { NavigationMenu as UiNavigationMenu } from "@ui-sdk/svelte/navigation-menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiNavigationMenu> = $props();
</script>

<UiNavigationMenu bind:value class={cn(BASE_CLASS, className)} {...rest} />
