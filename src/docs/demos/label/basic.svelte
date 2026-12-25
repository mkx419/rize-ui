<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import { Checkbox } from "#lib/components/checkbox/index.ts";
  import { Input } from "#lib/components/input/index.ts";
  import { Label } from "#lib/components/label/index.ts";
  import { Switch } from "#lib/components/switch/index.ts";
</script>

<div class="flex max-w-sm flex-col gap-5">
  <div class="flex flex-col gap-1.5">
    <Label for="demo-label-input">担当者名</Label>
    <Input id="demo-label-input" placeholder="ラベルをクリックするとフォーカスします" />
  </div>

  <Label>
    <Checkbox defaultChecked />
    利用規約に同意する
  </Label>

  <div class="flex items-center gap-3">
    <Switch id="demo-label-switch" />
    <Label for="demo-label-switch">メール通知を受け取る</Label>
  </div>
</div>
