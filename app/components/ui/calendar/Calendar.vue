<script setup lang="ts">
import { type HTMLAttributes } from 'vue'
import {
  CalendarRoot,
  type CalendarRootEmits,
  type CalendarRootProps,
  useForwardPropsEmits,
  CalendarHeader,
  CalendarHeading,
  CalendarPrev,
  CalendarNext,
  CalendarGrid,
  CalendarGridHead,
  CalendarHeadCell,
  CalendarGridBody,
  CalendarGridRow,
  CalendarCell,
  CalendarCellTrigger
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { cn } from '~/lib/utils'

const props = defineProps<CalendarRootProps & { class?: HTMLAttributes['class'] }>()
const emits = defineEmits<CalendarRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <CalendarRoot
    v-slot="{ grid, weekDays }"
    :class="cn('p-3 select-none', props.class)"
    v-bind="forwarded"
  >
    <CalendarHeader class="flex items-center justify-between pt-1 relative pb-2 border-b border-slate-100">
      <CalendarPrev
        class="h-7 w-7 bg-transparent p-0 text-slate-500 hover:text-slate-900 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 transition cursor-pointer"
      >
        <ChevronLeft class="h-4 w-4" />
      </CalendarPrev>
      <CalendarHeading class="text-xs sm:text-sm font-bold text-slate-800" />
      <CalendarNext
        class="h-7 w-7 bg-transparent p-0 text-slate-500 hover:text-slate-900 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 transition cursor-pointer"
      >
        <ChevronRight class="h-4 w-4" />
      </CalendarNext>
    </CalendarHeader>

    <div class="flex flex-col gap-y-4 mt-3">
      <CalendarGrid
        v-for="month in grid"
        :key="month.value.toString()"
        class="w-full border-collapse space-y-1"
      >
        <CalendarGridHead>
          <CalendarGridRow class="flex justify-between">
            <CalendarHeadCell
              v-for="day in weekDays"
              :key="day"
              class="text-slate-400 rounded-md w-8 font-semibold text-[11px] text-center"
            >
              {{ day }}
            </CalendarHeadCell>
          </CalendarGridRow>
        </CalendarGridHead>
        <CalendarGridBody class="grid gap-1 mt-1">
          <CalendarGridRow
            v-for="(weekDates, index) in month.rows"
            :key="`weekDate-${index}`"
            class="flex w-full justify-between"
          >
            <CalendarCell
              v-for="weekDate in weekDates"
              :key="weekDate.toString()"
              :date="weekDate"
              class="relative p-0 text-center text-xs focus-within:relative focus-within:z-20"
            >
              <CalendarCellTrigger
                :day="weekDate"
                :month="month.value"
                class="h-8 w-8 p-0 text-xs font-medium rounded-lg flex items-center justify-center transition-colors cursor-pointer hover:bg-slate-100 text-slate-700 data-[selected]:bg-emerald-600 data-[selected]:text-white data-[selected]:font-bold data-[selected]:shadow-xs data-[today]:border data-[today]:border-emerald-500 data-[outside-view]:text-slate-300 data-[outside-view]:opacity-50 data-[disabled]:text-slate-300 data-[disabled]:opacity-40"
              />
            </CalendarCell>
          </CalendarGridRow>
        </CalendarGridBody>
      </CalendarGrid>
    </div>
  </CalendarRoot>
</template>

