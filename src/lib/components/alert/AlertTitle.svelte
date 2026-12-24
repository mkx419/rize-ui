<!--
@component
`AlertTitle` — 状態通知用のアラートコンポーネント。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/feedback-alert--playground
-->

<script module lang="ts">
  const BASE_CLASS = "text-ui font-bold leading-snug";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLHeadingElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<h5 data-slot="alert-title" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</h5>
