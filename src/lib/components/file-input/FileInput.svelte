<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-3 data-disabled:opacity-60";
</script>

<script lang="ts">
  import { FileInput as UiFileInput } from "@ui-sdk/svelte/file-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiFileInput> = $props();
</script>

<UiFileInput bind:value class={cn(BASE_CLASS, className)} {...rest} />
