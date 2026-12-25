<!--
@component
`Toaster` — ルートに <Toaster /> を配置し toast() 関数で呼び出す通知システム。

- Title: Toast
- Category: Feedback
- UI SDK: https://ui-sdk.dev/docs/svelte/components/toast
- Docs: https://mkx419.github.io/rize-ui/components/toast/
-->

<script module lang="ts">
  const BASE_CLASS =
    "fixed bottom-4 end-4 z-50 " +
    "data-[side=top]:top-4 data-[side=top]:bottom-auto " +
    "data-[align=start]:start-4 data-[align=start]:end-auto " +
    "data-[align=center]:inset-x-0 data-[align=center]:mx-auto";
</script>

<script lang="ts">
  import CircleCheck from "@lucide/svelte/icons/circle-check";
  import CircleX from "@lucide/svelte/icons/circle-x";
  import Info from "@lucide/svelte/icons/info";
  import LoaderCircle from "@lucide/svelte/icons/loader-circle";
  import TriangleExclamationPoint from "@lucide/svelte/icons/triangle-exclamation-point";
  import X from "@lucide/svelte/icons/x";
  import {
    Toast as UiToast,
    ToastAction as UiToastAction,
    ToastClose as UiToastClose,
    ToastDescription as UiToastDescription,
    ToastRegion as UiToastRegion,
    ToastTitle as UiToastTitle,
  } from "@ui-sdk/svelte/toast";

  import type { Props, StrictOmit } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: StrictOmit<Props<typeof UiToastRegion>, "children"> =
    $props();
</script>

<UiToastRegion class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(item)}
    <UiToast
      class="flex items-center gap-3 rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated p-3.5 text-neutral-fg data-[type=success]:border-success-border data-[type=info]:border-info-border data-[type=warning]:border-warning-border data-[type=error]:border-danger-border"
    >
      <CircleCheck
        data-show="success"
        aria-hidden="true"
        class="size-4.5 shrink-0 text-success-fg"
      />
      <Info
        data-show="info"
        aria-hidden="true"
        class="size-4.5 shrink-0 text-info-fg"
      />
      <TriangleExclamationPoint
        data-show="warning"
        aria-hidden="true"
        class="size-4.5 shrink-0 text-warning-fg"
      />
      <CircleX
        data-show="error"
        aria-hidden="true"
        class="size-4.5 shrink-0 text-danger-fg"
      />
      <LoaderCircle
        data-show="loading"
        aria-hidden="true"
        class="size-4.5 shrink-0 animate-spin text-primary-fg"
      />
      <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        <UiToastTitle class="text-ui font-bold text-neutral-fg" />
        <UiToastDescription class="text-caption text-neutral-fg-muted" />
      </div>
      {#if item.action}
        <UiToastAction
          class="inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-xs bg-primary-solid px-2.5 text-caption leading-none font-bold whitespace-nowrap text-primary-on-solid transition-colors hover:bg-primary-solid-hover"
        />
      {/if}
      <UiToastClose
        aria-label="通知を閉じる"
        class="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-xs text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg"
      >
        <X aria-hidden="true" class="size-3.5" />
      </UiToastClose>
    </UiToast>
  {/snippet}
</UiToastRegion>

<style>
  @layer components {
    :global([data-slot="toast-region"]) {
      width: min(22.5rem, calc(100vw - 2rem));
      height: var(--toast-front-height);
    }

    :global([data-slot="toast-region"][data-expanded]) {
      height: calc(var(--toast-stack-height) + (var(--toast-count) - 1) * 12px);
    }

    :global([data-slot="toast"]) {
      --y: calc(var(--toast-index) * -12px);
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      z-index: calc(100 - var(--toast-index));
      overflow: hidden;
      height: var(--toast-height);
      translate: var(--toast-swipe-x, 0px) calc(var(--y) + var(--toast-swipe-y, 0px));
      scale: calc(1 - var(--toast-index) * 0.05);
      transition-property: translate, scale, opacity, height;
      transition-duration: 300ms;
      user-select: none;
    }

    :global([data-slot="toast-region"][data-side="top"] [data-slot="toast"]) {
      --y: calc(var(--toast-index) * 12px);
      top: 0;
      bottom: auto;
    }

    :global([data-slot="toast"]:not([data-front], [data-expanded])) {
      height: var(--toast-front-height);
    }

    :global([data-slot="toast"][data-expanded]) {
      --y: calc(-1 * (var(--toast-offset) + var(--toast-index) * 12px));
      scale: 1;
    }

    :global(
      [data-slot="toast-region"][data-side="top"] [data-slot="toast"][data-expanded]
    ) {
      --y: calc(var(--toast-offset) + var(--toast-index) * 12px);
    }

    :global([data-slot="toast"][data-starting-style]) {
      transition: none;
    }

    :global([data-slot="toast"][data-starting-style][data-front]) {
      --y: 100%;
    }

    :global(
      [data-slot="toast-region"][data-side="top"] [data-slot="toast"][data-starting-style][data-front]
    ) {
      --y: -100%;
    }

    :global(
      [data-slot="toast"]:is([data-starting-style]:not([data-front]), [data-ending-style])
    ) {
      opacity: 0;
    }

    :global([data-slot="toast"][data-swiping]) {
      transition: none;
    }

    @media (prefers-reduced-motion: reduce) {
      :global([data-slot="toast"]) {
        transition-property: opacity;
      }
    }
  }

  @layer utilities {
    :global([data-slot="toast"]:not([data-type="success"]) [data-show="success"]),
    :global([data-slot="toast"]:not([data-type="info"]) [data-show="info"]),
    :global([data-slot="toast"]:not([data-type="warning"]) [data-show="warning"]),
    :global([data-slot="toast"]:not([data-type="error"]) [data-show="error"]),
    :global([data-slot="toast"]:not([data-type="loading"]) [data-show="loading"]) {
      display: none;
    }
  }
</style>
