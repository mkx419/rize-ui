<script module lang="ts">
  const BASE_CLASS = "text-heading font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { DialogTitle as UiDialogTitle } from "@ui-sdk/svelte/dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiDialogTitle> = $props();
</script>

<UiDialogTitle class={cn(BASE_CLASS, className)} {...rest} />
