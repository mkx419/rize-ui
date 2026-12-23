<script module lang="ts">
  const BASE_CLASS = "text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import { AlertDialogDescription as UiAlertDialogDescription } from "@ui-sdk/svelte/alert-dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAlertDialogDescription> =
    $props();
</script>

<UiAlertDialogDescription
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
