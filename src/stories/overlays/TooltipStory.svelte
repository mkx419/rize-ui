<script lang="ts">
  import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
  } from "#lib/components/tooltip/index.ts";

  interface Props {
    side?: "top" | "bottom" | "left" | "right";
  }

  let { side = "top" }: Props = $props();
</script>

<div class="flex items-center justify-center p-16">
  <Tooltip>
    <TooltipTrigger variant="secondary">ホバーまたはフォーカス</TooltipTrigger>
    <TooltipContent {side}>
      キーボードフォーカスおよびホバーで表示されます
    </TooltipContent>
  </Tooltip>
</div>
