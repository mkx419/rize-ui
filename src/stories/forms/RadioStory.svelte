<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import { Radio, RadioGroup } from "#lib/components/radio/index.ts";

  interface Props {
    orientation?: "vertical" | "horizontal";
    size?: "lg" | "md" | "sm";
    disabled?: boolean;
  }

  let { orientation = "vertical", size = "md", disabled = false }: Props = $props();
  let value = $state<string | null>("email");
</script>

<div class="flex flex-col gap-3">
  <RadioGroup aria-label="希望連絡方法" {orientation} {disabled} bind:value>
    <Label>
      <Radio value="email" {size} />
      メール
    </Label>
    <Label>
      <Radio value="phone" {size} />
      電話
    </Label>
    <Label>
      <Radio value="chat" {size} />
      チャット
    </Label>
  </RadioGroup>
  <p class="text-caption text-neutral-fg-muted">選択中: {value ?? "未選択"}</p>
</div>
