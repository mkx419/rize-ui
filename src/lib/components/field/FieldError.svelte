<!--
@component
`FieldError` — ラベル・補足文・エラー表示をフォーム入力へ関連付けるフィールド。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/field
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-field--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex items-start gap-1.5 text-caption font-bold text-danger-fg";
</script>

<script lang="ts">
  import CircleExclamationPoint from "@lucide/svelte/icons/circle-exclamation-point";
  import { FieldError as UiFieldError } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiFieldError> = $props();
</script>

<UiFieldError class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <CircleExclamationPoint
      aria-hidden="true"
      class="mt-0.5 size-3.5 shrink-0"
    />
    <span>
      {#if userChildren}
        {@render userChildren(state)}
      {:else}
        {state.message}
      {/if}
    </span>
  {/snippet}
</UiFieldError>
