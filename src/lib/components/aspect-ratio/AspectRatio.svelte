<!--
@component
`AspectRatio` — メディアやプレースホルダーを指定のアスペクト比で保つコンテナ。

- Category: Layout
- Docs: https://mkx419.github.io/rize-ui/components/aspect-ratio/
-->

<script module lang="ts">
  const BASE_CLASS = "relative w-full overflow-hidden";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLDivElement> {
    /** 横幅に対する高さの比率（例: `16 / 9`, `4 / 3`, `1`）。 */
    ratio?: number;
    children?: Snippet;
  }

  let {
    ratio = 16 / 9,
    class: className,
    style,
    children,
    ...rest
  }: Props = $props();

  const mergedStyle = $derived(
    style ? `aspect-ratio: ${ratio}; ${style}` : `aspect-ratio: ${ratio};`,
  );
</script>

<div
  data-slot="aspect-ratio"
  style={mergedStyle}
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</div>
