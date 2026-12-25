<script lang="ts">
  import { Checkbox, CheckboxGroup } from "#lib/components/checkbox/index.ts";
  import { Label } from "#lib/components/label/index.ts";

  interface Props {
    mode?: "single" | "group";
    size?: "lg" | "md" | "sm";
    disabled?: boolean;
  }

  let { mode = "single", size = "md", disabled = false }: Props = $props();
  let selected = $state<string[]>(["status"]);
  const allValues = ["status", "deadline", "news"];
</script>

{#if mode === "group"}
  <CheckboxGroup
    aria-label="通知設定"
    bind:value={selected}
    {allValues}
    {disabled}
  >
    <Label>
      <Checkbox parent {size} />
      すべて選択
    </Label>
    <div class="ms-6 flex flex-col gap-2">
      <Label>
        <Checkbox value="status" {size} />
        コメントとメンション
      </Label>
      <Label>
        <Checkbox value="deadline" {size} />
        期限リマインダー
      </Label>
      <Label>
        <Checkbox value="news" {size} />
        プロダクトの更新情報
      </Label>
    </div>
  </CheckboxGroup>
{:else}
  <div class="flex flex-col gap-3">
    <Label>
      <Checkbox defaultChecked {size} {disabled} />
      チェック済み
    </Label>
    <Label>
      <Checkbox defaultChecked="indeterminate" {size} {disabled} />
      不確定状態 (indeterminate)
    </Label>
    <Label>
      <Checkbox {size} {disabled} />
      未チェック
    </Label>
  </div>
{/if}
