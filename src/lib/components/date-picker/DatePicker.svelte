<!--
@component
`DatePicker` — 入力フィールドとカレンダーポップオーバーを組み合わせた日付ピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/date-picker
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-datepicker--default
-->

<script module lang="ts">
  import {
    COMPOSITE_INPUT_BOX,
    POPUP_CARD_CONTENT,
  } from "#lib/internal/styles.js";

  const BASE_CLASS = "inline-flex flex-col gap-1.5";
  const INPUT_WRAPPER_CLASS = `${COMPOSITE_INPUT_BOX} gap-1`;
  const CONTENT_CLASS = `${POPUP_CARD_CONTENT} flex flex-col gap-3 rounded-sm p-4`;
</script>

<script lang="ts">
  import CalendarIcon from "@lucide/svelte/icons/calendar";
  import {
    DatePicker as UiDatePicker,
    DatePickerContent as UiDatePickerContent,
    DatePickerHint as UiDatePickerHint,
    DatePickerInput as UiDatePickerInput,
    DatePickerTrigger as UiDatePickerTrigger,
  } from "@ui-sdk/svelte/date-picker";

  import CalendarBody from "#lib/components/calendar/CalendarBody.svelte";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  interface DatePickerProps extends Props<typeof UiDatePicker> {
    inputLabel?: string;
    showHint?: boolean;
  }

  let {
    value = $bindable(),
    open = $bindable(),
    locale = "ja-JP",
    inputLabel,
    showHint = false,
    class: className,
    children: userChildren,
    ...rest
  }: DatePickerProps = $props();
</script>

<UiDatePicker
  bind:value
  bind:open
  {locale}
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <div class={INPUT_WRAPPER_CLASS}>
        <UiDatePickerInput
          aria-label={inputLabel}
          class="w-36 min-w-0 flex-1 bg-transparent py-2 font-mono text-ui text-neutral-fg outline-none shadow-none ring-0 placeholder:text-neutral-fg-muted"
        />
        <UiDatePickerTrigger
          aria-label="カレンダーを開く"
          class="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-xs text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg"
        >
          <CalendarIcon aria-hidden="true" class="size-4" />
        </UiDatePickerTrigger>
      </div>
      {#if showHint}
        <UiDatePickerHint class="text-caption text-neutral-fg-muted">
          {#snippet children(hint)}
            入力形式: {hint.placeholder}
          {/snippet}
        </UiDatePickerHint>
      {/if}
      <UiDatePickerContent sideOffset={6} class={CONTENT_CLASS}>
        <CalendarBody />
      </UiDatePickerContent>
    {/if}
  {/snippet}
</UiDatePicker>
