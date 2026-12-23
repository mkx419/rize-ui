<script lang="ts">
  import { Avatar, AvatarFallback } from "#lib/components/avatar/index.ts";

  interface Props {
    mode?: "playground" | "sizes";
    size?: "lg" | "md" | "sm";
    fallback?: string;
  }

  let { mode = "playground", size = "md", fallback = "山田" }: Props = $props();
</script>

{#if mode === "sizes"}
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
{:else}
  <Avatar {size} role="img" aria-label="{fallback}のアバター">
    <AvatarFallback>{fallback}</AvatarFallback>
  </Avatar>
{/if}
