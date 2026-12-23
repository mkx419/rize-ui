<script module lang="ts">
  const BASE_CLASS = "fixed bottom-4 end-4 z-50 data-[side=top]:top-4 data-[side=top]:bottom-auto data-[align=start]:start-4 data-[align=start]:end-auto data-[align=center]:inset-x-0 data-[align=center]:mx-auto";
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
      class="flex items-center gap-3 rounded-lg border border-neutral-border-strong bg-neutral-bg-elevated p-3.5 text-neutral-fg shadow-lg data-[type=success]:border-success-border data-[type=info]:border-info-border data-[type=warning]:border-warning-border data-[type=error]:border-danger-border"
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
          class="inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-md bg-primary-solid px-2.5 text-caption leading-none font-bold whitespace-nowrap text-primary-on-solid transition-colors hover:bg-primary-solid-hover"
        />
      {/if}
      <UiToastClose
        aria-label="通知を閉じる"
        class="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg"
      >
        <X aria-hidden="true" class="size-3.5" />
      </UiToastClose>
    </UiToast>
  {/snippet}
</UiToastRegion>
