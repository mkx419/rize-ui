<!--
@component
`SelectSeparator` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-select--basic
-->

<script lang="ts">
  import { SelectSeparator as UiSelectSeparator } from "@ui-sdk/svelte/select";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let { class: className, ...rest }: Props<typeof UiSelectSeparator> = $props();
</script>

<UiSelectSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
