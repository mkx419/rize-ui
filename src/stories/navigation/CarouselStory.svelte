<script lang="ts">
  import {
    Carousel,
    CarouselContent,
    CarouselIndicator,
    CarouselIndicatorGroup,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    CarouselViewport,
  } from "#lib/components/carousel/index.ts";

  interface Props {
    loop?: boolean;
  }

  let { loop = false }: Props = $props();

  const slides = [
    {
      title: "01. OKLCH + APCA-W3 カラートークン",
      body: "ライト・ダーク双方で知覚コントラストを数値検証したセマンティックトークン。",
    },
    {
      title: "02. WAI-ARIA 準拠の操作性",
      body: "キーボードナビゲーション、フォーカス管理、RTL 対応を標準で内蔵。",
    },
    {
      title: "03. 軽やかで明快なモーション",
      body: "prefers-reduced-motion に配慮しつつ操作フィードバックを直感的に提示。",
    },
  ];
</script>

<div class="max-w-lg">
  <Carousel aria-label="機能紹介スライド" {loop}>
    <CarouselViewport class="rounded-sm border border-neutral-border">
      <CarouselContent>
        {#each slides as slide, i (slide.title)}
          <CarouselItem
            index={i}
            class="flex min-h-44 flex-col justify-center gap-2 bg-neutral-bg-elevated p-8"
          >
            <h3 class="text-heading-sm font-bold text-neutral-fg">
              {slide.title}
            </h3>
            <p class="text-ui text-neutral-fg-muted">{slide.body}</p>
          </CarouselItem>
        {/each}
      </CarouselContent>
    </CarouselViewport>
    <div class="flex items-center justify-between gap-4">
      <div class="flex items-center gap-2">
        <CarouselPrevious />
        <CarouselNext />
      </div>
      <CarouselIndicatorGroup class="flex items-center gap-1.5">
        {#each slides as slide, i (slide.title)}
          <CarouselIndicator
            index={i}
            aria-label={`スライド ${i + 1}`}
            class="size-2.5 cursor-pointer rounded-full bg-neutral-border-strong transition-colors data-selected:bg-primary-solid"
          />
        {/each}
      </CarouselIndicatorGroup>
    </div>
  </Carousel>
</div>
