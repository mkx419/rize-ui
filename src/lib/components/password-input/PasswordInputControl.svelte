<script module lang="ts">
  const BASE_CLASS = "min-w-0 flex-1 bg-transparent py-2 text-ui text-neutral-fg outline-none shadow-none ring-0 placeholder:text-neutral-fg-muted data-disabled:cursor-not-allowed";
</script>

<script lang="ts">
  import { PasswordInputControl as UiPasswordInputControl } from "@ui-sdk/svelte/password-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiPasswordInputControl> =
    $props();
</script>

<UiPasswordInputControl
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
