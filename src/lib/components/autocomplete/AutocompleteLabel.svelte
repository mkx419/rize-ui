<!--
@component
`AutocompleteLabel` — 自由入力を許容しながら候補をサジェストするオートコンプリート。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/autocomplete
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-autocomplete--default
-->

<script module lang="ts">
  import { FIELD_LABEL_BLOCK } from "#lib/internal/styles.js";

  const BASE_CLASS = FIELD_LABEL_BLOCK;
</script>

<script lang="ts">
  import { AutocompleteLabel as UiAutocompleteLabel } from "@ui-sdk/svelte/autocomplete";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteLabel> = $props();
</script>

<UiAutocompleteLabel class={cn(BASE_CLASS, className)} {...rest} />
