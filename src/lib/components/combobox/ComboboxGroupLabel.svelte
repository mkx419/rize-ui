<script lang="ts">
  import { ComboboxGroupLabel as UiComboboxGroupLabel } from "@ui-sdk/svelte/combobox";

  import { POPUP_GROUP_LABEL } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiComboboxGroupLabel> = $props();
</script>

<UiComboboxGroupLabel class={cn(POPUP_GROUP_LABEL, className)} {...rest} />
