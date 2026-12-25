<script lang="ts">
  import {
    Timeline,
    TimelineConnector,
    TimelineDescription,
    TimelineItem,
    TimelineMarker,
    TimelineTime,
    TimelineTitle,
  } from "#lib/components/timeline/index.ts";
</script>

<div class="max-w-lg">
  <Timeline aria-label="注文・配送履歴">
    <TimelineItem status="complete">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime>2026年4月1日 09:15</TimelineTime>
      <TimelineTitle>注文を受付</TimelineTitle>
      <TimelineDescription>
        注文番号 #2026-04128 を発行しました。
      </TimelineDescription>
    </TimelineItem>
    <TimelineItem status="complete">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime>2026年4月1日 09:16</TimelineTime>
      <TimelineTitle>決済の確認完了</TimelineTitle>
      <TimelineDescription>
        クレジットカード決済が正常に処理されました。
      </TimelineDescription>
    </TimelineItem>
    <TimelineItem status="current">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime>2026年4月2日 10:00</TimelineTime>
      <TimelineTitle>商品の発送準備中</TimelineTitle>
      <TimelineDescription>
        通常 1〜2 営業日以内に発送通知をお送りします。
      </TimelineDescription>
    </TimelineItem>
    <TimelineItem status="upcoming">
      <TimelineMarker />
      <TimelineTime>予定</TimelineTime>
      <TimelineTitle>配送完了</TimelineTitle>
      <TimelineDescription>
        追跡番号からリアルタイムに配送状況を確認できます。
      </TimelineDescription>
    </TimelineItem>
  </Timeline>
</div>
