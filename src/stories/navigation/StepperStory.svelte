<script lang="ts">
  import {
    Stepper,
    StepperDescription,
    StepperIndicator,
    StepperItem,
    StepperList,
    StepperNext,
    StepperPanel,
    StepperPrevious,
    StepperSeparator,
    StepperTitle,
    StepperTrigger,
  } from "#lib/components/stepper/index.ts";

  interface Props {
    orientation?: "horizontal" | "vertical";
    linear?: boolean;
  }

  let { orientation = "horizontal", linear = true }: Props = $props();

  const steps = [
    {
      value: "account",
      title: "基本情報",
      description: "氏名・メール",
      content: "表示名とメールアドレスを入力します。",
    },
    {
      value: "workspace",
      title: "ワークスペース",
      description: "チーム名・URL",
      content: "チーム名とワークスペース URL を設定します。",
    },
    {
      value: "confirm",
      title: "内容確認",
      description: "作成前チェック",
      content: "設定内容を確認し、問題なければワークスペースを作成します。",
    },
  ];
</script>

<div class="max-w-2xl">
  <Stepper aria-label="セットアップ手順" {orientation} {linear}>
    <StepperList>
      {#each steps as step, i (step.value)}
        <StepperItem value={step.value}>
          <StepperTrigger>
            <StepperIndicator>{i + 1}</StepperIndicator>
            <div class="flex flex-col">
              <StepperTitle>{step.title}</StepperTitle>
              <StepperDescription>{step.description}</StepperDescription>
            </div>
          </StepperTrigger>
          {#if i < steps.length - 1}
            <StepperSeparator />
          {/if}
        </StepperItem>
      {/each}
    </StepperList>

    {#each steps as step (step.value)}
      <StepperPanel
        value={step.value}
        class="rounded-sm border border-neutral-border bg-neutral-bg-elevated p-5 text-ui text-neutral-fg"
      >
        <p class="font-bold">{step.title}</p>
        <p class="mt-1 text-neutral-fg-muted">{step.content}</p>
      </StepperPanel>
    {/each}

    <div class="flex items-center justify-between gap-3">
      <StepperPrevious>戻る</StepperPrevious>
      <StepperNext>次へ</StepperNext>
    </div>
  </Stepper>
</div>
