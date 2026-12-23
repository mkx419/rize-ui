<script lang="ts">
  import { MenuSeparator as UiMenuSeparator } from "@ui-sdk/svelte/menu";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let { class: className, ...rest }: Props<typeof UiMenuSeparator> = $props();
</script>

<UiMenuSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
