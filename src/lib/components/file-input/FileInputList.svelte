<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-2";
</script>

<script lang="ts">
  import { FileInputList as UiFileInputList } from "@ui-sdk/svelte/file-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiFileInputList> = $props();
</script>

<UiFileInputList class={cn(BASE_CLASS, className)} {...rest} />
