<!--
@component
`AvatarImage` — 画像とフォールバック表示を切り替えるアバター。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/avatar
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-avatar--playground
-->

<script module lang="ts">
  const BASE_CLASS = "size-full object-cover";
</script>

<script lang="ts">
  import { AvatarImage as UiAvatarImage } from "@ui-sdk/svelte/avatar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAvatarImage> = $props();
</script>

<UiAvatarImage class={cn(BASE_CLASS, className)} {...rest} />
