<script lang="ts">
  import { ComboboxEmpty as UiComboboxEmpty } from "@ui-sdk/svelte/combobox";

  import { POPUP_EMPTY } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let { class: className, ...rest }: Props<typeof UiComboboxEmpty> = $props();
</script>

<UiComboboxEmpty class={cn(POPUP_EMPTY, className)} {...rest} />
