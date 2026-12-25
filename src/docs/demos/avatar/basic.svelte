<!--
@demo
title: サイズ一覧
-->

<script lang="ts">
  import { Avatar, AvatarFallback } from "#lib/components/avatar/index.ts";
</script>

<div class="flex items-center gap-4">
  <Avatar size="lg" role="img" aria-label="山田 太郎">
    <AvatarFallback>山田</AvatarFallback>
  </Avatar>
  <Avatar size="md" role="img" aria-label="佐藤 花子">
    <AvatarFallback>佐藤</AvatarFallback>
  </Avatar>
  <Avatar size="sm" role="img" aria-label="鈴木 一郎">
    <AvatarFallback>鈴木</AvatarFallback>
  </Avatar>
</div>
