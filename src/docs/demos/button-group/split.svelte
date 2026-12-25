<!--
@demo
title: 分割ボタン（Menu 連携）
order: 2
-->

<script lang="ts">
  import ChevronDown from "@lucide/svelte/icons/chevron-down";

  import { Button, ButtonGroup } from "#lib/components/button/index.ts";
  import {
    Menu,
    MenuContent,
    MenuItem,
    MenuSeparator,
    MenuTrigger,
  } from "#lib/components/menu/index.ts";
  import { toast } from "#lib/components/toast/index.ts";
</script>

<ButtonGroup aria-label="保存操作">
  <Button variant="primary" onclick={() => toast.success("保存しました")}>
    保存する
  </Button>
  <Menu onAction={(action) => toast(`操作「${action}」を選択しました`)}>
    <MenuTrigger
      variant="primary"
      size="icon"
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
