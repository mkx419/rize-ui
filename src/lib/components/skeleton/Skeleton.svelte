<!--
@component
`Skeleton` — 読み込み中のプレースホルダーを示すスケルトン。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-skeleton--card-placeholder
-->

<script module lang="ts">
  const BASE_CLASS = "animate-pulse rounded-xs bg-neutral-bg-subtle-hover motion-reduce:animate-none";
</script>

<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  type Props = HTMLAttributes<HTMLDivElement>;

  let { class: className, ...rest }: Props = $props();
</script>

<div
  data-slot="skeleton"
  aria-hidden="true"
  class={cn(BASE_CLASS, className)}
  {...rest}
></div>
