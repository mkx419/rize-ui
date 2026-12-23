<script lang="ts">
  import { CommandSeparator as UiCommandSeparator } from "@ui-sdk/svelte/command";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandSeparator> = $props();
</script>

<UiCommandSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
