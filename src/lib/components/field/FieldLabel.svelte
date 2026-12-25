<!--
@component
`FieldLabel` — ラベル・補足文・エラー表示をフォーム入力へ関連付けるフィールド。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/field
- Docs: https://mkx419.github.io/rize-ui/components/field/
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex cursor-pointer items-center gap-2 text-ui font-bold text-neutral-fg data-disabled:cursor-not-allowed data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import { FieldLabel as UiFieldLabel } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  interface LabelProps extends Props<typeof UiFieldLabel> {
    /** 「必須」または「任意」の補助ラベルを表示します。 */
    requirement?: "required" | "optional";
  }

  let {
    requirement,
    class: className,
    children: userChildren,
    ...rest
  }: LabelProps = $props();
</script>

<UiFieldLabel class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <span>{@render userChildren?.(state)}</span>
    {#if requirement === "required"}
      <span
        aria-hidden="true"
        class="inline-flex items-center rounded-xs border border-danger-border/35 bg-danger-bg px-1.5 py-0.5 text-caption font-bold text-danger-fg"
      >
        必須
      </span>
    {:else if requirement === "optional"}
      <span
        aria-hidden="true"
        class="inline-flex items-center rounded-xs border border-neutral-border-strong bg-neutral-bg px-1.5 py-0.5 text-caption font-medium text-neutral-fg"
      >
        任意
      </span>
    {/if}
  {/snippet}
</UiFieldLabel>
