<!--
@component
`AutocompleteItem` — 自由入力を許容しながら候補をサジェストするオートコンプリート。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/autocomplete
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-autocomplete--default
-->

<script module lang="ts">
  import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "flex min-h-9 cursor-pointer select-none items-center gap-2 rounded-xs border border-transparent px-2.5 py-1.5 " +
    "text-ui text-neutral-fg outline-none transition-colors " +
    "data-highlighted:bg-neutral-bg-subtle " +
    DISABLED_INTERACTIVE;
</script>

<script lang="ts">
  import { AutocompleteItem as UiAutocompleteItem } from "@ui-sdk/svelte/autocomplete";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteItem> = $props();
</script>

<UiAutocompleteItem class={cn(BASE_CLASS, className)} {...rest} />
