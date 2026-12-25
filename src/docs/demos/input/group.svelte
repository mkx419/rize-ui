<!--
@demo
title: InputGroup とクリアボタン
order: 2
-->

<script lang="ts">
  import { Input, InputClear, InputGroup } from "#lib/components/input/index.ts";

  let query = $state("rize-ui");
</script>

<div class="max-w-md">
  <InputGroup>
    <span class="text-neutral-fg-muted">https://</span>
    <Input bind:value={query} aria-label="ドメイン" placeholder="example.com" />
    <InputClear aria-label="入力をクリア" />
  </InputGroup>
</div>
