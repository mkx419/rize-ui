<script lang="ts">
  import ChevronLeft from "@lucide/svelte/icons/chevron-left";
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import {
    CalendarDay as UiCalendarDay,
    CalendarGrid as UiCalendarGrid,
    CalendarHeading as UiCalendarHeading,
    CalendarNext as UiCalendarNext,
    CalendarPrevious as UiCalendarPrevious,
    CalendarWeekday as UiCalendarWeekday,
    CalendarWeekdays as UiCalendarWeekdays,
    CalendarWeeks as UiCalendarWeeks,
  } from "@ui-sdk/svelte/calendar";

  import {
    CALENDAR_DAY_CELL,
    CALENDAR_NAV_BTN,
    CALENDAR_WEEKDAY,
  } from "#lib/internal/styles.js";
</script>

<div class="flex items-center justify-between gap-2">
  <UiCalendarPrevious aria-label="前の月" class={CALENDAR_NAV_BTN}>
    <ChevronLeft aria-hidden="true" class="size-4 rtl:rotate-180" />
  </UiCalendarPrevious>
  <UiCalendarHeading class="text-ui font-bold text-neutral-fg" />
  <UiCalendarNext aria-label="次の月" class={CALENDAR_NAV_BTN}>
    <ChevronRight aria-hidden="true" class="size-4 rtl:rotate-180" />
  </UiCalendarNext>
</div>
<UiCalendarGrid class="border-separate [border-spacing:0_2px]">
  <UiCalendarWeekdays>
    {#snippet children(index)}
      <UiCalendarWeekday {index} class={CALENDAR_WEEKDAY} />
    {/snippet}
  </UiCalendarWeekdays>
  <UiCalendarWeeks>
    {#snippet children(cell)}
      <UiCalendarDay value={cell.date} class={CALENDAR_DAY_CELL}>
        {Number(cell.date.slice(8))}
      </UiCalendarDay>
    {/snippet}
  </UiCalendarWeeks>
</UiCalendarGrid>
