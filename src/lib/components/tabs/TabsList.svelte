<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const tabsList = /* @__PURE__ */ tv({
    base: "relative isolate inline-flex items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
    variants: {
      variant: {
        underline:
          "w-full gap-1 border-b border-neutral-border data-[orientation=vertical]:w-auto data-[orientation=vertical]:border-e data-[orientation=vertical]:border-b-0",
        pill: "gap-1 rounded-lg border border-neutral-border bg-neutral-bg-subtle p-1",
      },
    },
    defaultVariants: {
      variant: "underline",
    },
  });

  const tabsIndicator = /* @__PURE__ */ tv({
    base: "pointer-events-none absolute transition-[top,left,width,height] duration-200 ease-out motion-reduce:transition-none",
    variants: {
      variant: {
        underline: "z-10 bg-primary-solid",
        pill: "-z-1 rounded-md border border-neutral-border bg-neutral-bg-elevated shadow-xs",
      },
    },
    defaultVariants: {
      variant: "underline",
    },
  });
</script>

<script lang="ts">
  import {
    TabsIndicator as UiTabsIndicator,
    TabsList as UiTabsList,
  } from "@ui-sdk/svelte/tabs";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";
  import { setTabsVariant, type TabsVariant } from "./context.js";

  let {
    variant = "underline",
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiTabsList, typeof tabsList> = $props();

  setTabsVariant(() => variant as TabsVariant);
</script>

<UiTabsList class={cn(tabsList({ variant }), className)} {...rest}>
  {#snippet children(state)}
    <UiTabsIndicator
      data-variant={variant}
      class={tabsIndicator({ variant })}
    />
    {@render userChildren?.(state)}
  {/snippet}
</UiTabsList>

<style>
  @layer components {
    :global([data-slot="tabs-indicator"][data-variant="pill"]) {
      top: var(--active-tab-top);
      left: var(--active-tab-left);
      width: var(--active-tab-width);
      height: var(--active-tab-height);
    }

    :global([data-slot="tabs-indicator"][data-variant="underline"]) {
      top: calc(var(--active-tab-top) + var(--active-tab-height) - 2px);
      left: var(--active-tab-left);
      width: var(--active-tab-width);
      height: 2px;
    }

    :global(
      [data-slot="tabs-indicator"][data-variant="underline"][data-orientation="vertical"]
    ) {
      top: var(--active-tab-top);
      left: calc(var(--active-tab-left) + var(--active-tab-width) - 2px);
      width: 2px;
      height: var(--active-tab-height);
    }

    :global([data-slot="tabs-indicator"]:not([data-visible])) {
      opacity: 0;
    }

    :global([data-slot="tabs-indicator"][data-activation-direction="none"]) {
      transition: none;
    }

    @media (prefers-reduced-motion: reduce) {
      :global([data-slot="tabs-indicator"]) {
        transition: none;
      }
    }
  }
</style>
