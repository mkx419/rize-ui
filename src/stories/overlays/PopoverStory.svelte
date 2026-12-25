<script lang="ts">
  import {
    Popover,
    PopoverClose,
    PopoverContent,
    PopoverDescription,
    PopoverTitle,
    PopoverTrigger,
  } from "#lib/components/popover/index.ts";

  interface Props {
    side?: "top" | "bottom" | "left" | "right";
    align?: "start" | "center" | "end";
  }

  let { side = "bottom", align = "start" }: Props = $props();
</script>

<div class="p-12">
  <Popover>
    <PopoverTrigger variant="secondary">クイックヘルプ</PopoverTrigger>
    <PopoverContent {side} {align}>
      <PopoverTitle>キーボードショートカット</PopoverTitle>
      <PopoverDescription>
        Ctrl + K でコマンドパレットを開き、ページ移動や検索を素早く実行できます。
      </PopoverDescription>
      <div class="mt-3 flex justify-end">
        <PopoverClose>了解しました</PopoverClose>
      </div>
    </PopoverContent>
  </Popover>
</div>
