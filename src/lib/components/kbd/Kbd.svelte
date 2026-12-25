<!--
@component
`Kbd` — キーボードショートカットや操作キーを示すインライン表記。

- Category: Data Display
- Docs: https://mkx419.github.io/rize-ui/components/kbd/
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-5 min-w-5 items-center justify-center rounded-xs border border-neutral-border-strong bg-neutral-bg-subtle px-1.5 font-mono text-caption font-medium text-neutral-fg";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<kbd data-slot="kbd" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</kbd>
