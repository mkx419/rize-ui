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
  <Timeline aria-label="申請処理履歴">
    <TimelineItem status="complete">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime>2026年4月1日 09:15</TimelineTime>
      <TimelineTitle>オンライン申請を受付</TimelineTitle>
      <TimelineDescription>
        申請番号 #2026-04128 を発行しました。
      </TimelineDescription>
    </TimelineItem>
    <TimelineItem status="complete">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime>2026年4月2日 14:30</TimelineTime>
      <TimelineTitle>本人確認書類の確認完了</TimelineTitle>
      <TimelineDescription>
        添付されたマイナンバーカードの電子署名を確認しました。
      </TimelineDescription>
    </TimelineItem>
    <TimelineItem status="current">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime>2026年4月3日 10:00</TimelineTime>
      <TimelineTitle>担当部署にて審査中</TimelineTitle>
      <TimelineDescription>
        通常3営業日以内に審査結果を通知します。
      </TimelineDescription>
    </TimelineItem>
    <TimelineItem status="upcoming">
      <TimelineMarker />
      <TimelineTime>予定</TimelineTime>
      <TimelineTitle>審査完了・証明書発行</TimelineTitle>
      <TimelineDescription>
        マイページから電子証明書をダウンロードできます。
      </TimelineDescription>
    </TimelineItem>
  </Timeline>
</div>
