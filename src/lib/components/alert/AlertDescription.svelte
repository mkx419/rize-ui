<!--
@component
`AlertDescription` — 状態通知用のアラートコンポーネント。

- Docs: https://mkx419.github.io/rize-ui/components/alert/
-->

<script module lang="ts">
  const BASE_CLASS = "text-ui text-neutral-fg";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLDivElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<div
  data-slot="alert-description"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</div>
