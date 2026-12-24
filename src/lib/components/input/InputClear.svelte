<!--
@component
`InputClear` — テキスト入力およびアドオン構成用コンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-input--playground
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-xs text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg";
</script>

<script lang="ts">
  import X from "@lucide/svelte/icons/x";
  import { InputClear as UiInputClear } from "@ui-sdk/svelte/input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiInputClear> = $props();
</script>

<UiInputClear class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <X aria-hidden="true" class="size-3.5" />
    {/if}
  {/snippet}
</UiInputClear>
