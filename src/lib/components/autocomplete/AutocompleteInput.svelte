<!--
@component
`AutocompleteInput` — 自由入力を許容しながら候補をサジェストするオートコンプリート。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/autocomplete
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-autocomplete--default
-->

<script lang="ts">
  import { AutocompleteInput as UiAutocompleteInput } from "@ui-sdk/svelte/autocomplete";

  import { TEXT_INPUT_BOX } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteInput> = $props();
</script>

<UiAutocompleteInput class={cn(TEXT_INPUT_BOX, className)} {...rest} />
