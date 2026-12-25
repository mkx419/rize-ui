<!--
@component
`Progress` — 確定値・不確定状態に対応するプログレスバー。

- Category: Feedback
- UI SDK: https://ui-sdk.dev/docs/svelte/components/progress
- Docs: https://mkx419.github.io/rize-ui/components/progress/
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-1.5";
</script>

<script lang="ts">
  import { Progress as UiProgress } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    /** 進捗値・パーセント表記のロケール。 */
    locale = "ja-JP",
    class: className,
    ...rest
  }: Props<typeof UiProgress> = $props();
</script>

<UiProgress {locale} class={cn(BASE_CLASS, className)} {...rest} />
