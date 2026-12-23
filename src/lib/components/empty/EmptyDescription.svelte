<script module lang="ts">
  const BASE_CLASS = "max-w-md text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLParagraphElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<p
  data-slot="empty-description"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</p>
