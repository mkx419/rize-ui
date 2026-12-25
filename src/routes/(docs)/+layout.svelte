<script lang="ts">
  import ChevronLeft from "@lucide/svelte/icons/chevron-left";
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import MenuIcon from "@lucide/svelte/icons/menu";
  import Moon from "@lucide/svelte/icons/moon";
  import Sun from "@lucide/svelte/icons/sun";
  import { page } from "$app/state";
  import type { Snippet } from "svelte";

  import { Button } from "#lib/components/button/index.ts";
  import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
  } from "#lib/components/drawer/index.ts";
  import { Separator } from "#lib/components/separator/index.ts";
  import CommandSearch from "../../docs/CommandSearch.svelte";
  import { ALL_DOC_ITEMS, DOC_NAV } from "../../docs/docs-data.js";
  import { docHref, type DocRouteHref } from "../../docs/paths.js";

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();

  let darkMode = $state(
    typeof document !== "undefined" && document.documentElement.classList.contains("dark"),
  );
  let mobileMenuOpen = $state(false);

  function normalizePath(pathname: string): string {
    return pathname.endsWith("/") ? pathname : `${pathname}/`;
  }

  const currentPath = $derived(normalizePath(page.url.pathname));
  const currentIndex = $derived(
    ALL_DOC_ITEMS.findIndex((item) => normalizePath(docHref(item.href)) === currentPath),
  );
  const prevItem = $derived(currentIndex > 0 ? ALL_DOC_ITEMS[currentIndex - 1] : undefined);
  const nextItem = $derived(
    currentIndex >= 0 && currentIndex < ALL_DOC_ITEMS.length - 1
      ? ALL_DOC_ITEMS[currentIndex + 1]
      : undefined,
  );

  function toggleDarkMode() {
    darkMode = !darkMode;
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", darkMode);
    }
  }

  function isActive(href: DocRouteHref): boolean {
    return normalizePath(docHref(href)) === currentPath;
  }
</script>

<div class="min-h-dvh bg-neutral-bg text-neutral-fg">
  <header
    class="sticky top-0 z-30 border-b border-neutral-border bg-neutral-bg/95 backdrop-blur-xs"
  >
    <div class="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
      <div class="flex items-center gap-2.5">
        <div class="desktop:hidden">
          <Drawer side="left" bind:open={mobileMenuOpen}>
            <DrawerTrigger variant="ghost" size="icon-sm" aria-label="メニューを開く">
              <MenuIcon aria-hidden="true" class="size-4" />
            </DrawerTrigger>
            <DrawerContent class="overflow-y-auto">
              <DrawerHeader>
                <DrawerTitle>rize-ui Docs</DrawerTitle>
              </DrawerHeader>
              <nav aria-label="ドキュメントメニュー" class="flex flex-col gap-5 py-2">
                {#each DOC_NAV as group (group.label)}
                  <div class="flex flex-col gap-0.5">
                    <p class="px-2.5 pb-1 text-caption font-bold text-neutral-fg-muted">
                      {group.label}
                    </p>
                    {#each group.items as item (item.href)}
                      <a
                        href={docHref(item.href)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        onclick={() => (mobileMenuOpen = false)}
                        class="rounded-xs px-2.5 py-1.5 text-ui transition-colors {isActive(item.href)
                          ? 'bg-primary-bg font-bold text-primary-fg'
                          : 'text-neutral-fg hover:bg-neutral-bg-subtle'}"
                      >
                        {item.title}
                      </a>
                    {/each}
                  </div>
                {/each}
              </nav>
            </DrawerContent>
          </Drawer>
        </div>

        <a
          href={docHref("/")}
          class="inline-flex items-center gap-2.5 text-neutral-fg no-underline"
        >
          <span
            class="inline-flex size-7 items-center justify-center rounded-xs bg-primary-solid text-caption font-bold text-primary-on-solid"
            aria-hidden="true"
          >
            R
          </span>
          <span class="text-subhead font-bold leading-none">rize-ui</span>
        </a>
      </div>

      <div class="flex items-center gap-2">
        <CommandSearch />
        <a
          href={docHref("/showcase/")}
          class="hidden rounded-xs px-2.5 py-1.5 text-caption font-medium text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg sm:inline-flex"
        >
          ショーケース
        </a>
        <a
          href={docHref("/llms.txt")}
          class="hidden rounded-xs px-2.5 py-1.5 font-mono text-caption text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg md:inline-flex"
        >
          llms.txt
        </a>
        <Button
          variant="ghost"
          size="icon-sm"
          onclick={toggleDarkMode}
          aria-label={darkMode ? "ライトモードに切り替え" : "ダークモードに切り替え"}
        >
          {#if darkMode}
            <Sun aria-hidden="true" class="size-4" />
          {:else}
            <Moon aria-hidden="true" class="size-4" />
          {/if}
        </Button>
      </div>
    </div>
  </header>

  <div class="mx-auto flex max-w-7xl">
    <aside
      class="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-e border-neutral-border px-4 py-6 desktop:block"
    >
      <nav aria-label="サイドバーナビゲーション" class="flex flex-col gap-5">
        {#each DOC_NAV as group (group.label)}
          <div class="flex flex-col gap-0.5">
            <p class="px-2.5 pb-1 text-caption font-bold text-neutral-fg-muted">
              {group.label}
            </p>
            {#each group.items as item (item.href)}
              <a
                href={docHref(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
                class="rounded-xs px-2.5 py-1.5 text-ui transition-colors {isActive(item.href)
                  ? 'bg-primary-bg font-bold text-primary-fg'
                  : 'text-neutral-fg hover:bg-neutral-bg-subtle'}"
              >
                {item.title}
              </a>
            {/each}
          </div>
        {/each}
      </nav>
    </aside>

    <main class="min-w-0 flex-1 px-5 py-8 sm:px-8 desktop:px-12">
      <div class="mx-auto flex max-w-3xl flex-col gap-8">
        {@render children()}

        {#if prevItem || nextItem}
          <Separator />
          <nav aria-label="前後ページ" class="flex items-center justify-between gap-4 pb-8">
            {#if prevItem}
              <a
                href={docHref(prevItem.href)}
                class="inline-flex items-center gap-1.5 rounded-xs border border-neutral-border px-3.5 py-2 text-ui font-medium text-neutral-fg transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle"
              >
                <ChevronLeft aria-hidden="true" class="size-4 text-neutral-fg-muted" />
                <span>{prevItem.title}</span>
              </a>
            {:else}
              <span></span>
            {/if}

            {#if nextItem}
              <a
                href={docHref(nextItem.href)}
                class="inline-flex items-center gap-1.5 rounded-xs border border-neutral-border px-3.5 py-2 text-ui font-medium text-neutral-fg transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle"
              >
                <span>{nextItem.title}</span>
                <ChevronRight aria-hidden="true" class="size-4 text-neutral-fg-muted" />
              </a>
            {/if}
          </nav>
        {/if}
      </div>
    </main>
  </div>
</div>
