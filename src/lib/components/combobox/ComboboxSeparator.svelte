<script lang="ts">
  import { ComboboxSeparator as UiComboboxSeparator } from "@ui-sdk/svelte/combobox";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiComboboxSeparator> = $props();
</script>

<UiComboboxSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
