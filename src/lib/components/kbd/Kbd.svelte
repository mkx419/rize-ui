<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-5 min-w-5 items-center justify-center rounded-sm border border-neutral-border-strong bg-neutral-bg-subtle px-1.5 font-mono text-caption font-medium text-neutral-fg shadow-[0_1px_0_var(--neutral-border-strong)]";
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
