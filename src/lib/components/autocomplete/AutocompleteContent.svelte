<!--
@component
`AutocompleteContent` — 自由入力を許容しながら候補をサジェストするオートコンプリート。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/autocomplete
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-autocomplete--default
-->

<script lang="ts">
  import { AutocompleteContent as UiAutocompleteContent } from "@ui-sdk/svelte/autocomplete";

  import { POPUP_LIST_CONTENT } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    sideOffset = 6,
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteContent> = $props();
</script>

<UiAutocompleteContent
  {sideOffset}
  class={cn(POPUP_LIST_CONTENT, className)}
  {...rest}
/>
