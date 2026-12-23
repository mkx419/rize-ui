<script lang="ts">
  import { Input, InputClear, InputGroup } from "#lib/components/input/index.ts";

  interface Props {
    mode?: "playground" | "group" | "sizes";
    size?: "lg" | "md" | "sm";
    disabled?: boolean;
    readonly?: boolean;
    placeholder?: string;
  }

  let {
    mode = "playground",
    size = "md",
    disabled = false,
    readonly = false,
    placeholder = "テキストを入力...",
  }: Props = $props();

  let query = $state("rize-ui");
</script>

<div class="flex max-w-md flex-col gap-4">
  {#if mode === "group"}
    <InputGroup>
      <span class="text-neutral-fg-muted">https://</span>
      <Input bind:value={query} aria-label="ドメイン" placeholder="example.go.jp" />
      <InputClear aria-label="入力をクリア" />
    </InputGroup>
  {:else if mode === "sizes"}
    <Input size="lg" aria-label="Large" placeholder="Large (lg)" />
    <Input size="md" aria-label="Medium" placeholder="Medium (md)" />
    <Input size="sm" aria-label="Small" placeholder="Small (sm)" />
    <Input disabled aria-label="Disabled" defaultValue="無効状態" />
  {:else}
    <Input {size} {disabled} {readonly} {placeholder} aria-label="入力フィールド" />
  {/if}
</div>
