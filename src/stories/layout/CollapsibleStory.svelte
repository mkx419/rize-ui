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
    <CollapsibleTrigger>申請に必要な添付書類を表示</CollapsibleTrigger>
    <CollapsiblePanel>
      <ul
        class="mt-3 flex flex-col gap-2 border-t border-neutral-border pt-3 text-ui text-neutral-fg-muted"
      >
        <li>1. 本人確認書類（マイナンバーカードまたは運転免許証）</li>
        <li>2. 住民票の写し（発行から3か月以内）</li>
        <li>3. 口座確認書類（通帳またはキャッシュカードの写し）</li>
      </ul>
    </CollapsiblePanel>
  </Collapsible>
</div>
