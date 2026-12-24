<script lang="ts">
  import Plus from "@lucide/svelte/icons/plus";
  import Search from "@lucide/svelte/icons/search";
  import Settings from "@lucide/svelte/icons/settings";
  import Trash2 from "@lucide/svelte/icons/trash-2";

  import { Button } from "#lib/components/button/index.ts";

  interface Props {
    variant?: "solid" | "subtle" | "outline" | "text";
    color?: "neutral" | "primary" | "danger";
    size?: "lg" | "md" | "sm" | "icon-lg" | "icon" | "icon-sm";
    disabled?: boolean;
    label?: string;
    showMatrix?: boolean;
  }

  let {
    variant = "solid",
    color = "primary",
    size = "md",
    disabled = false,
    label = "保存する",
    showMatrix = false,
  }: Props = $props();

  const isIconSize = $derived(
    size === "icon" || size === "icon-sm" || size === "icon-lg",
  );
</script>

{#if showMatrix}
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="solid" color="primary" size="lg">申請する (lg)</Button>
      <Button variant="solid" color="primary" size="md">保存する (md)</Button>
      <Button variant="solid" color="primary" size="sm">実行 (sm)</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="solid" color="primary">Primary Solid</Button>
      <Button variant="solid" color="danger">Danger Solid</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="subtle" color="neutral">Neutral Subtle</Button>
      <Button variant="subtle" color="primary">Primary Subtle</Button>
      <Button variant="subtle" color="danger">Danger Subtle</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="outline" color="neutral">Neutral Outline</Button>
      <Button variant="outline" color="primary">Primary Outline</Button>
      <Button variant="outline" color="danger">Danger Outline</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="text" color="neutral">Neutral Text</Button>
      <Button variant="text" color="primary">Primary Text</Button>
      <Button variant="text" color="danger">Danger Text</Button>
      <Button variant="solid" color="primary" disabled>無効状態</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="solid" color="primary" size="icon-lg" aria-label="新規作成 (大)">
        <Plus aria-hidden="true" class="size-5" />
      </Button>
      <Button variant="solid" color="primary" size="icon" aria-label="新規作成">
        <Plus aria-hidden="true" class="size-4" />
      </Button>
      <Button variant="subtle" color="neutral" size="icon" aria-label="検索">
        <Search aria-hidden="true" class="size-4" />
      </Button>
      <Button variant="outline" color="neutral" size="icon" aria-label="設定">
        <Settings aria-hidden="true" class="size-4" />
      </Button>
      <Button variant="outline" color="danger" size="icon-sm" aria-label="削除">
        <Trash2 aria-hidden="true" class="size-3.5" />
      </Button>
      <Button variant="outline" color="neutral" size="icon" disabled aria-label="無効なアイコンボタン">
        <Settings aria-hidden="true" class="size-4" />
      </Button>
    </div>
  </div>
{:else if isIconSize}
  <Button {variant} {color} {size} {disabled} aria-label={label}>
    <Settings aria-hidden="true" class={size === "icon-sm" ? "size-3.5" : size === "icon-lg" ? "size-5" : "size-4"} />
  </Button>
{:else}
  <Button {variant} {color} {size} {disabled}>{label}</Button>
{/if}
