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
    <PopoverTrigger variant="subtle">クイックヘルプ</PopoverTrigger>
    <PopoverContent {side} {align}>
      <PopoverTitle>電子証明書について</PopoverTitle>
      <PopoverDescription>
        署名用電子証明書はマイナンバーカード交付時に設定した 6〜16 桁の英数字パスワードが必要です。
      </PopoverDescription>
      <div class="mt-3 flex justify-end">
        <PopoverClose>了解しました</PopoverClose>
      </div>
    </PopoverContent>
  </Popover>
</div>
