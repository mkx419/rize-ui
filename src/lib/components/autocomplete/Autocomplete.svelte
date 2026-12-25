<!--
@component
`Autocomplete` — 自由入力を許容しながら候補をサジェストするオートコンプリート。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/autocomplete
- Docs: https://mkx419.github.io/rize-ui/components/autocomplete/
-->

<script lang="ts">
  import { Autocomplete as UiAutocomplete } from "@ui-sdk/svelte/autocomplete";

  import type { Props } from "#lib/types.js";

  let {
    value = $bindable(),
    open = $bindable(),
    ...rest
  }: Props<typeof UiAutocomplete> = $props();
</script>

<UiAutocomplete bind:value bind:open {...rest} />
