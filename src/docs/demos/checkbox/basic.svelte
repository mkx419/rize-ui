<!--
@demo
title: 単体・不確定状態
order: 1
-->

<script lang="ts">
  import { Checkbox } from "#lib/components/checkbox/index.ts";
  import { Label } from "#lib/components/label/index.ts";

  let checked = $state(true);
</script>

<div class="flex flex-col gap-3">
  <Label>
    <Checkbox bind:checked />
    利用規約に同意する
  </Label>
  <Label>
    <Checkbox defaultChecked="indeterminate" />
    不確定状態 (indeterminate)
  </Label>
  <Label>
    <Checkbox disabled />
    無効状態
  </Label>
</div>
