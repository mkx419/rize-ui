<script lang="ts">
  import AlignCenter from "@lucide/svelte/icons/align-center";
  import AlignLeft from "@lucide/svelte/icons/align-left";
  import AlignRight from "@lucide/svelte/icons/align-right";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import Copy from "@lucide/svelte/icons/copy";
  import Pencil from "@lucide/svelte/icons/pencil";
  import Trash2 from "@lucide/svelte/icons/trash-2";

  import { Button, ButtonGroup } from "#lib/components/button/index.ts";
  import {
    Menu,
    MenuContent,
    MenuItem,
    MenuSeparator,
    MenuTrigger,
  } from "#lib/components/menu/index.ts";
  import { toast } from "#lib/components/toast/index.ts";

  interface Props {
    mode?: "default" | "icons" | "split" | "vertical";
    size?: "md" | "sm";
  }

  let { mode = "default", size = "md" }: Props = $props();
</script>

{#if mode === "icons"}
  <ButtonGroup aria-label="テキスト配置">
    <Button
      variant="outline"
      size={size === "sm" ? "icon-sm" : "icon"}
      aria-label="左揃え"
      onclick={() => toast("左揃え")}
    >
      <AlignLeft aria-hidden="true" class={size === "sm" ? "size-3.5" : "size-4"} />
    </Button>
    <Button
      variant="outline"
      size={size === "sm" ? "icon-sm" : "icon"}
      aria-label="中央揃え"
      onclick={() => toast("中央揃え")}
    >
      <AlignCenter aria-hidden="true" class={size === "sm" ? "size-3.5" : "size-4"} />
    </Button>
    <Button
      variant="outline"
      size={size === "sm" ? "icon-sm" : "icon"}
      aria-label="右揃え"
      onclick={() => toast("右揃え")}
    >
      <AlignRight aria-hidden="true" class={size === "sm" ? "size-3.5" : "size-4"} />
    </Button>
  </ButtonGroup>
{:else if mode === "split"}
  <div class="flex flex-wrap items-center gap-4">
    <ButtonGroup aria-label="保存操作">
      <Button
        variant="solid"
        color="primary"
        {size}
        onclick={() => toast.success("保存しました")}
      >
        保存する
      </Button>
      <Menu onAction={(action) => toast(`操作「${action}」を選択しました`)}>
        <MenuTrigger
          variant="solid"
          color="primary"
          size={size === "sm" ? "icon-sm" : "icon"}
          aria-label="その他の保存方法"
          class="border-s-primary-on-solid/30"
        >
          <ChevronDown aria-hidden="true" class="size-4" />
        </MenuTrigger>
        <MenuContent align="end">
          <MenuItem value="下書きとして保存">下書きとして保存</MenuItem>
          <MenuItem value="別名で保存">別名で保存</MenuItem>
          <MenuSeparator />
          <MenuItem value="PDFで書き出し">PDF で書き出し</MenuItem>
        </MenuContent>
      </Menu>
    </ButtonGroup>

    <ButtonGroup aria-label="アウトライン分割ボタン">
      <Button
        variant="outline"
        {size}
        onclick={() => toast("エクスポートを開始しました")}
      >
        エクスポート
      </Button>
      <Menu onAction={(action) => toast(`「${action}」で書き出します`)}>
        <MenuTrigger
          variant="outline"
          size={size === "sm" ? "icon-sm" : "icon"}
          aria-label="出力形式を選択"
        >
          <ChevronDown aria-hidden="true" class="size-4" />
        </MenuTrigger>
        <MenuContent align="end">
          <MenuItem value="CSV">CSV (.csv)</MenuItem>
          <MenuItem value="JSON">JSON (.json)</MenuItem>
        </MenuContent>
      </Menu>
    </ButtonGroup>
  </div>
{:else if mode === "vertical"}
  <ButtonGroup orientation="vertical" aria-label="ドキュメント操作">
    <Button variant="outline" {size} class="justify-start">
      <Pencil aria-hidden="true" class="size-4" />
      編集
    </Button>
    <Button variant="outline" {size} class="justify-start">
      <Copy aria-hidden="true" class="size-4" />
      複製
    </Button>
    <Button variant="outline" color="danger" {size} class="justify-start">
      <Trash2 aria-hidden="true" class="size-4" />
      削除
    </Button>
  </ButtonGroup>
{:else}
  <div class="flex flex-col items-start gap-4">
    <ButtonGroup aria-label="表示期間">
      <Button variant="outline" {size}>日</Button>
      <Button variant="outline" {size}>週</Button>
      <Button variant="outline" {size}>月</Button>
      <Button variant="outline" {size} disabled>年</Button>
    </ButtonGroup>

    <ButtonGroup aria-label="操作アクション">
      <Button variant="outline" size="sm">
        <Pencil aria-hidden="true" class="size-3.5" />
        編集
      </Button>
      <Button variant="outline" size="sm">
        <Copy aria-hidden="true" class="size-3.5" />
        複製
      </Button>
      <Button variant="outline" color="danger" size="sm">
        <Trash2 aria-hidden="true" class="size-3.5" />
        削除
      </Button>
    </ButtonGroup>
  </div>
{/if}
