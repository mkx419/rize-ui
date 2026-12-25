<script lang="ts">
  import Inbox from "@lucide/svelte/icons/inbox";

  import { Button } from "#lib/components/button/index.ts";
  import {
    Empty,
    EmptyActions,
    EmptyDescription,
    EmptyIcon,
    EmptyTitle,
  } from "#lib/components/empty/index.ts";
</script>

<div class="max-w-lg">
  <Empty>
    <EmptyIcon>
      <Inbox aria-hidden="true" class="size-6" />
    </EmptyIcon>
    <EmptyTitle>該当するプロジェクトがありません</EmptyTitle>
    <EmptyDescription>
      検索条件を変更するか、新しいプロジェクトを作成してください。
    </EmptyDescription>
    <EmptyActions>
      <Button variant="secondary">条件をリセット</Button>
      <Button variant="primary">新規プロジェクトを作成</Button>
    </EmptyActions>
  </Empty>
</div>
