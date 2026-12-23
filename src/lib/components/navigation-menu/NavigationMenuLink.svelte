<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-0.5 rounded-md px-3 py-2 text-ui text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-active:bg-primary-bg data-active:font-medium data-active:text-primary-fg";
</script>

<script lang="ts">
  import { NavigationMenuLink as UiNavigationMenuLink } from "@ui-sdk/svelte/navigation-menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiNavigationMenuLink> = $props();
</script>

<UiNavigationMenuLink class={cn(BASE_CLASS, className)} {...rest} />
