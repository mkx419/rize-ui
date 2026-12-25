<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
  } from "#lib/components/tooltip/index.ts";
</script>

<Tooltip>
  <TooltipTrigger variant="secondary">ホバーまたはフォーカス</TooltipTrigger>
  <TooltipContent>キーボードフォーカスおよびホバーで表示されます</TooltipContent>
</Tooltip>
