<script lang="ts">
  import { Avatar, AvatarFallback } from "#lib/components/avatar/index.ts";
  import { Badge } from "#lib/components/badge/index.ts";
  import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
  } from "#lib/components/hover-card/index.ts";
</script>

<div class="py-6">
  <p class="text-ui text-neutral-fg">
    承認担当者:
    <HoverCard>
      <HoverCardTrigger
        href="#profile"
        class="font-medium text-primary-fg underline underline-offset-4"
      >
        @tanaka_design
      </HoverCardTrigger>
      <HoverCardContent>
        <div class="flex items-start gap-3">
          <Avatar role="img" aria-label="田中 健太">
            <AvatarFallback>田</AvatarFallback>
          </Avatar>
          <div class="flex flex-col gap-1">
            <div class="flex items-center gap-2">
              <span class="text-ui font-bold text-neutral-fg">田中 健太</span>
              <Badge color="primary" size="sm">デザインチーム</Badge>
            </div>
            <p class="text-caption text-neutral-fg-muted">
              デジタルサービス基盤・アクセシビリティ推進担当。
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  </p>
</div>
