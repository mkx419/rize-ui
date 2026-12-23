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
      <AccordionTrigger>申請後に内容の修正はできますか？</AccordionTrigger>
      <AccordionPanel>
        審査開始前であれば、マイページの申請履歴から取り下げのうえ再申請いただけます。
      </AccordionPanel>
    </AccordionItem>
    <AccordionItem value="faq-2">
      <AccordionTrigger>手数料の支払い方法には何がありますか？</AccordionTrigger>
      <AccordionPanel>
        クレジットカード、Pay-easy、およびコード決済に対応しています。
      </AccordionPanel>
    </AccordionItem>
    <AccordionItem value="faq-3" disabled>
      <AccordionTrigger>法人向け一括申請（準備中）</AccordionTrigger>
      <AccordionPanel>近日公開予定です。</AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
