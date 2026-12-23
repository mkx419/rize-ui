<script lang="ts">
  import { ComboboxInput as UiComboboxInput } from "@ui-sdk/svelte/combobox";

  import { TEXT_INPUT_BOX } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let { class: className, ...rest }: Props<typeof UiComboboxInput> = $props();
</script>

<UiComboboxInput class={cn(TEXT_INPUT_BOX, className)} {...rest} />
