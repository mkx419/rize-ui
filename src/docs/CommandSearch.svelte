<script lang="ts">
  import Search from "@lucide/svelte/icons/search";
  import { goto } from "$app/navigation";

  import { Button } from "#lib/components/button/index.ts";
  import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandGroupLabel,
    CommandInput,
    CommandItem,
    CommandList,
  } from "#lib/components/command/index.ts";
  import { Dialog, DialogContent, DialogTitle } from "#lib/components/dialog/index.ts";
  import { Kbd } from "#lib/components/kbd/index.ts";
  import { DOC_NAV } from "./docs-data.js";
  import { docHref, type DocRouteHref } from "./paths.js";

  let open = $state(false);

  function handleKeydown(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      open = !open;
    }
  }

  function navigate(href: DocRouteHref) {
    open = false;
    void goto(docHref(href));
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<Button
  variant="secondary"
  size="sm"
  onclick={() => (open = true)}
  class="min-w-36 justify-between gap-4 whitespace-nowrap text-neutral-fg-muted sm:w-56"
>
  <span class="inline-flex shrink-0 items-center gap-1.5">
    <Search aria-hidden="true" class="size-3.5 shrink-0" />
    <span>検索…</span>
  </span>
  <span class="hidden shrink-0 items-center gap-1 sm:inline-flex">
    <Kbd>Ctrl</Kbd>
    <Kbd>K</Kbd>
  </span>
</Button>

<Dialog bind:open>
  <DialogContent showClose={false} class="p-0">
    <DialogTitle class="sr-only">ドキュメント検索</DialogTitle>
    <Command aria-label="ドキュメント検索" class="border-0">
      <CommandInput placeholder="63 コンポーネントやガイドを検索…" />
      <CommandList>
        <CommandEmpty>該当するページが見つかりません</CommandEmpty>
        {#each DOC_NAV as group (group.label)}
          <CommandGroup>
            <CommandGroupLabel>{group.label}</CommandGroupLabel>
            {#each group.items as item (item.href)}
              <CommandItem
                value={`${item.title} ${item.summary} ${(item.keywords ?? []).join(" ")}`}
                onSelect={() => navigate(item.href)}
              >
                <div class="flex flex-col">
                  <span class="font-medium text-neutral-fg">{item.title}</span>
                  <span class="text-caption text-neutral-fg-muted">{item.summary}</span>
                </div>
              </CommandItem>
            {/each}
          </CommandGroup>
        {/each}
      </CommandList>
    </Command>
  </DialogContent>
</Dialog>
