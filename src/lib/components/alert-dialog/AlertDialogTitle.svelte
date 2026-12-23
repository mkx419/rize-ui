<script module lang="ts">
  const BASE_CLASS = "text-heading font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { AlertDialogTitle as UiAlertDialogTitle } from "@ui-sdk/svelte/alert-dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAlertDialogTitle> = $props();
</script>

<UiAlertDialogTitle class={cn(BASE_CLASS, className)} {...rest} />
