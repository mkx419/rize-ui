<script lang="ts">
  import CalendarIcon from "@lucide/svelte/icons/calendar";
  import FileText from "@lucide/svelte/icons/file-text";
  import Search from "@lucide/svelte/icons/search";
  import Settings from "@lucide/svelte/icons/settings";
  import User from "@lucide/svelte/icons/user";

  import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandGroupLabel,
    CommandInput,
    CommandItem,
    CommandItemIcon,
    CommandList,
    CommandSeparator,
    CommandShortcut,
  } from "#lib/components/command/index.ts";

  let lastCommand = $state("コマンドを選択してください");
</script>

<div class="flex max-w-md flex-col gap-3">
  <Command aria-label="コマンドパレット">
    <CommandInput placeholder="機能やページを検索…" />
    <CommandList>
      <CommandEmpty>一致するコマンドが見つかりません</CommandEmpty>
      <CommandGroup>
        <CommandGroupLabel>よく使う操作</CommandGroupLabel>
        <CommandItem
          value="new-application"
          onSelect={() => (lastCommand = "新規申請を作成")}
        >
          <CommandItemIcon>
            <FileText aria-hidden="true" class="size-4 text-neutral-fg-muted" />
          </CommandItemIcon>
          <span>新規申請を作成</span>
          <CommandShortcut>⌘N</CommandShortcut>
        </CommandItem>
        <CommandItem
          value="search-docs"
          onSelect={() => (lastCommand = "手続きガイドを検索")}
        >
          <CommandItemIcon>
            <Search aria-hidden="true" class="size-4 text-neutral-fg-muted" />
          </CommandItemIcon>
          <span>手続きガイドを検索</span>
          <CommandShortcut>⌘F</CommandShortcut>
        </CommandItem>
        <CommandItem
          value="schedule"
          onSelect={() => (lastCommand = "窓口予約カレンダー")}
        >
          <CommandItemIcon>
            <CalendarIcon aria-hidden="true" class="size-4 text-neutral-fg-muted" />
          </CommandItemIcon>
          <span>窓口予約カレンダー</span>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup>
        <CommandGroupLabel>アカウント</CommandGroupLabel>
        <CommandItem
          value="profile"
          onSelect={() => (lastCommand = "プロフィール設定")}
        >
          <CommandItemIcon>
            <User aria-hidden="true" class="size-4 text-neutral-fg-muted" />
          </CommandItemIcon>
          <span>プロフィール設定</span>
        </CommandItem>
        <CommandItem
          value="preferences"
          onSelect={() => (lastCommand = "通知・表示設定")}
        >
          <CommandItemIcon>
            <Settings aria-hidden="true" class="size-4 text-neutral-fg-muted" />
          </CommandItemIcon>
          <span>通知・表示設定</span>
          <CommandShortcut>⌘,</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
  <p class="text-caption text-neutral-fg-muted">実行結果: {lastCommand}</p>
</div>
