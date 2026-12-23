<script lang="ts">
  import AlignCenter from "@lucide/svelte/icons/align-center";
  import AlignLeft from "@lucide/svelte/icons/align-left";
  import AlignRight from "@lucide/svelte/icons/align-right";
  import Bold from "@lucide/svelte/icons/bold";
  import Italic from "@lucide/svelte/icons/italic";
  import Underline from "@lucide/svelte/icons/underline";

  import {
    Toolbar,
    ToolbarButton,
    ToolbarGroup,
    ToolbarSeparator,
  } from "#lib/components/toolbar/index.ts";

  interface Props {
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
  }

  let { orientation = "horizontal", disabled = false }: Props = $props();
  let lastAction = $state("書式ボタンを選択してください");
</script>

<div class="flex flex-col items-start gap-3">
  <Toolbar aria-label="テキスト書式" {orientation} {disabled}>
    <ToolbarGroup
      class="flex items-center gap-0.5 data-[orientation=vertical]:flex-col"
    >
      <ToolbarButton aria-label="太字" onclick={() => (lastAction = "太字")}>
        <Bold aria-hidden="true" class="size-4" />
      </ToolbarButton>
      <ToolbarButton aria-label="斜体" onclick={() => (lastAction = "斜体")}>
        <Italic aria-hidden="true" class="size-4" />
      </ToolbarButton>
      <ToolbarButton aria-label="下線" onclick={() => (lastAction = "下線")}>
        <Underline aria-hidden="true" class="size-4" />
      </ToolbarButton>
    </ToolbarGroup>
    <ToolbarSeparator />
    <ToolbarGroup
      class="flex items-center gap-0.5 data-[orientation=vertical]:flex-col"
    >
      <ToolbarButton aria-label="左揃え" onclick={() => (lastAction = "左揃え")}>
        <AlignLeft aria-hidden="true" class="size-4" />
      </ToolbarButton>
      <ToolbarButton aria-label="中央揃え" onclick={() => (lastAction = "中央揃え")}>
        <AlignCenter aria-hidden="true" class="size-4" />
      </ToolbarButton>
      <ToolbarButton aria-label="右揃え" onclick={() => (lastAction = "右揃え")}>
        <AlignRight aria-hidden="true" class="size-4" />
      </ToolbarButton>
    </ToolbarGroup>
  </Toolbar>
  <p class="text-caption text-neutral-fg-muted">操作: {lastAction}</p>
</div>
