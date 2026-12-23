<script lang="ts">
  import { Textarea } from "#lib/components/textarea/index.ts";

  interface Props {
    size?: "lg" | "md" | "sm";
    autoResize?: boolean;
    disabled?: boolean;
    placeholder?: string;
  }

  let {
    size = "md",
    autoResize = true,
    disabled = false,
    placeholder = "複数行のメッセージを入力してください...",
  }: Props = $props();

  let value = $state("");
</script>

<div class="flex max-w-md flex-col gap-2">
  <Textarea
    aria-label="メッセージ"
    {size}
    {autoResize}
    {disabled}
    {placeholder}
    bind:value
    maxlength={200}
  />
  <p class="text-end text-caption text-neutral-fg-muted">{value.length} / 200 文字</p>
</div>
