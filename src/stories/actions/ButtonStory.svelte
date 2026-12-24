<script lang="ts">
  import Plus from "@lucide/svelte/icons/plus";
  import Search from "@lucide/svelte/icons/search";
  import Settings from "@lucide/svelte/icons/settings";
  import Trash2 from "@lucide/svelte/icons/trash-2";

  import { Button } from "#lib/components/button/index.ts";

  interface Props {
    variant?:
      | "primary"
      | "secondary"
      | "subtle"
      | "ghost"
      | "danger"
      | "danger-outline";
    size?:
      | "lg"
      | "md"
      | "sm"
      | "xs"
      | "icon-lg"
      | "icon"
      | "icon-sm"
      | "icon-xs";
    disabled?: boolean;
    label?: string;
    showMatrix?: boolean;
  }

  let {
    variant = "primary",
    size = "md",
    disabled = false,
    label = "保存する",
    showMatrix = false,
  }: Props = $props();

  const isIconSize = $derived(
    size === "icon" ||
      size === "icon-sm" ||
      size === "icon-xs" ||
      size === "icon-lg",
  );
  const iconClass = $derived(
    size === "icon-xs" || size === "icon-sm"
      ? "size-3.5"
      : size === "icon-lg"
        ? "size-5"
        : "size-4",
  );
</script>

{#if showMatrix}
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="primary" size="lg">申請する (lg)</Button>
      <Button variant="primary" size="md">保存する (md)</Button>
      <Button variant="primary" size="sm">実行 (sm)</Button>
      <Button variant="secondary" size="xs">コピー (xs)</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="subtle">Subtle</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="danger-outline">Danger Outline</Button>
      <Button variant="primary" disabled>無効状態</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="primary" size="icon-lg" aria-label="新規作成 (大)">
        <Plus aria-hidden="true" class="size-5" />
      </Button>
      <Button variant="primary" size="icon" aria-label="新規作成">
        <Plus aria-hidden="true" class="size-4" />
      </Button>
      <Button variant="secondary" size="icon" aria-label="設定">
        <Settings aria-hidden="true" class="size-4" />
      </Button>
      <Button variant="subtle" size="icon" aria-label="検索">
        <Search aria-hidden="true" class="size-4" />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="設定 (小)">
        <Settings aria-hidden="true" class="size-3.5" />
      </Button>
      <Button variant="danger-outline" size="icon-xs" aria-label="削除">
        <Trash2 aria-hidden="true" class="size-3.5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        disabled
        aria-label="無効なアイコンボタン"
      >
        <Settings aria-hidden="true" class="size-4" />
      </Button>
    </div>
  </div>
{:else if isIconSize}
  <Button {variant} {size} {disabled} aria-label={label}>
    <Settings aria-hidden="true" class={iconClass} />
  </Button>
{:else}
  <Button {variant} {size} {disabled}>{label}</Button>
{/if}
