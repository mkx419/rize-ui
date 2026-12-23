<script lang="ts">
  import { CommandGroupLabel as UiCommandGroupLabel } from "@ui-sdk/svelte/command";

  import { POPUP_GROUP_LABEL } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandGroupLabel> = $props();
</script>

<UiCommandGroupLabel class={cn(POPUP_GROUP_LABEL, className)} {...rest} />
