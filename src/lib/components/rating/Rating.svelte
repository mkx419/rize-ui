<!--
@component
`Rating` — 整数・半星（0.5 刻み）評価とキーボード操作に対応するレーティング。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/rating
- Docs: https://mkx419.github.io/rize-ui/components/rating/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const rating = /* @__PURE__ */ tv({
    base: "inline-flex items-center gap-1 data-disabled:cursor-not-allowed",
  });

  const starSize = /* @__PURE__ */ tv({
    variants: {
      size: {
        sm: "size-4",
        md: "size-5",
        lg: "size-6",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import Star from "@lucide/svelte/icons/star";
  import {
    Rating as UiRating,
    RatingItem as UiRatingItem,
  } from "@ui-sdk/svelte/rating";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  interface RatingProps extends Props<typeof UiRating, typeof rating> {
    /** 星アイコンのサイズ。 */
    size?: "sm" | "md" | "lg";
  }

  const defaultValueLabel = (score: number, max: number) => `${max}段階中${score}`;

  let {
    value = $bindable(),
    size = "md",
    /**
     * 各スコアのスクリーンリーダー用ラベル生成関数。
     * @type {(score: number, max: number) => string}
     * @default (score, max) => `${max}段階中${score}`
     */
    getValueLabel = defaultValueLabel,
    class: className,
    children: userChildren,
    ...rest
  }: RatingProps = $props();
</script>

<UiRating bind:value {getValueLabel} class={cn(rating(), className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <UiRatingItem
        class="relative inline-flex cursor-pointer items-center justify-center rounded-xs text-neutral-border-strong transition-transform hover:scale-110 data-filled:not-data-disabled:text-warning-solid data-partial:not-data-disabled:text-warning-solid data-disabled:pointer-events-none data-disabled:text-neutral-fg-disabled data-readonly:cursor-default [&>[data-slot=rating-radio]]:cursor-pointer [&>[data-slot=rating-radio]]:rounded-xs data-disabled:[&>[data-slot=rating-radio]]:cursor-not-allowed data-readonly:[&>[data-slot=rating-radio]]:cursor-default motion-reduce:transition-none"
      >
        {#snippet children(itemState)}
          <span class="relative inline-flex">
            <Star aria-hidden="true" class={starSize({ size })} />
            {#if itemState.fill > 0}
              <span
                class="pointer-events-none absolute inset-y-0 start-0 overflow-hidden text-warning-solid in-data-disabled:text-neutral-fg-disabled"
                style={`width: ${itemState.fill * 100}%`}
              >
                <Star
                  aria-hidden="true"
                  class={cn(starSize({ size }), "max-w-none fill-current")}
                />
              </span>
            {/if}
          </span>
        {/snippet}
      </UiRatingItem>
    {/if}
  {/snippet}
</UiRating>
