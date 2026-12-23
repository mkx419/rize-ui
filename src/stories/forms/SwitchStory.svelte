<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import { Switch } from "#lib/components/switch/index.ts";

  interface Props {
    mode?: "playground" | "sizes";
    size?: "lg" | "md" | "sm";
    disabled?: boolean;
  }

  let { mode = "playground", size = "md", disabled = false }: Props = $props();
  let checked = $state(true);
</script>

{#if mode === "sizes"}
  <div class="flex flex-col gap-4">
    <Label><Switch size="lg" defaultChecked />大 (lg)</Label>
    <Label><Switch size="md" defaultChecked />中 (md)</Label>
    <Label><Switch size="sm" defaultChecked />小 (sm)</Label>
    <Label><Switch size="md" disabled defaultChecked />無効 (disabled)</Label>
  </div>
{:else}
  <div class="flex flex-col gap-3">
    <Label>
      <Switch {size} {disabled} bind:checked />
      自動一時保存を有効にする
    </Label>
    <p class="text-caption text-neutral-fg-muted">状態: {checked ? "ON" : "OFF"}</p>
  </div>
{/if}
