<script lang="ts">
  import {
    Collapsible,
    CollapsiblePanel,
    CollapsibleTrigger,
  } from "#lib/components/collapsible/index.ts";

  interface Props {
    defaultOpen?: boolean;
    disabled?: boolean;
  }

  let { defaultOpen = false, disabled = false }: Props = $props();
</script>

<div class="max-w-md">
  <Collapsible
    {defaultOpen}
    {disabled}
    class="rounded-sm border border-neutral-border bg-neutral-bg-elevated p-4"
  >
    <CollapsibleTrigger>リリースノート v0.2.0 の詳細を表示</CollapsibleTrigger>
    <CollapsiblePanel>
      <ul
        class="mt-3 flex flex-col gap-2 border-t border-neutral-border pt-3 text-ui text-neutral-fg-muted"
      >
        <li>1. OKLCH ベースのライト／ダークカラーシステムを追加</li>
        <li>2. キーボード操作とフォーカスリングの視認性を改善</li>
        <li>3. DatePicker・Combobox・Command など主要コンポーネントを追加</li>
      </ul>
    </CollapsiblePanel>
  </Collapsible>
</div>
