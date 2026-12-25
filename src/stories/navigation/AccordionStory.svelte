<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
  } from "#lib/components/accordion/index.ts";

  interface Props {
    multiple?: boolean;
  }

  let { multiple = false }: Props = $props();
</script>

<div class="max-w-xl">
  <Accordion aria-label="よくある質問" {multiple} defaultValue={["faq-1"]}>
    <AccordionItem value="faq-1">
      <AccordionTrigger>プランはいつでも変更できますか？</AccordionTrigger>
      <AccordionPanel>
        はい、ワークスペースの請求設定からいつでもアップグレード・ダウングレードが可能です。
      </AccordionPanel>
    </AccordionItem>
    <AccordionItem value="faq-2">
      <AccordionTrigger>支払い方法には何がありますか？</AccordionTrigger>
      <AccordionPanel>
        クレジットカード、請求書払い、および口座振替に対応しています。
      </AccordionPanel>
    </AccordionItem>
    <AccordionItem value="faq-3" disabled>
      <AccordionTrigger>エンタープライズ向け監査ログ（準備中）</AccordionTrigger>
      <AccordionPanel>近日公開予定です。</AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
