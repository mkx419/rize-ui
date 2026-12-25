<!--
@component
`Skeleton` — 読み込み中のプレースホルダーを示すスケルトン。

- Category: Data Display
- Docs: https://mkx419.github.io/rize-ui/components/skeleton/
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
