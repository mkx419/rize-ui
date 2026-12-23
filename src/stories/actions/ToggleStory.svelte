<script lang="ts">
  import { Toggle, ToggleGroup } from "#lib/components/toggle/index.ts";

  interface Props {
    mode?: "single" | "group";
    variant?: "default" | "outline";
    size?: "lg" | "md" | "sm";
    disabled?: boolean;
    multiple?: boolean;
  }

  let {
    mode = "single",
    variant = "outline",
    size = "md",
    disabled = false,
    multiple = true,
  }: Props = $props();

  let pressed = $state(false);
  let selected = $state<string[]>(["bold"]);
</script>

{#if mode === "group"}
  <div class="flex flex-col items-start gap-3">
    <ToggleGroup {multiple} {disabled} bind:value={selected} aria-label="書式設定">
      <Toggle value="bold" {size}>太字</Toggle>
      <Toggle value="italic" {size}>斜体</Toggle>
      <Toggle value="underline" {size}>下線</Toggle>
    </ToggleGroup>
    <p class="text-caption text-neutral-fg-muted">
      選択中: {selected.length ? selected.join(", ") : "なし"}
    </p>
  </div>
{:else}
  <div class="flex flex-col items-start gap-3">
    <Toggle {variant} {size} {disabled} bind:pressed>ピン留め</Toggle>
    <p class="text-caption text-neutral-fg-muted">状態: {pressed ? "ON" : "OFF"}</p>
  </div>
{/if}
