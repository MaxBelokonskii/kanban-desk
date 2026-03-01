<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useBoardStore } from '../stores/board'
import type { Card } from '../types'
import KanbanColumn from './KanbanColumn.vue'
import CardModal from './CardModal.vue'

const board = useBoardStore()
const isMobile = useMediaQuery('(max-width: 639px)')
const activeTabIndex = ref(0)
const selectedCard = ref<Card | null>(null)

const activeColumn = computed(() => board.columns[activeTabIndex.value])

function openCard(card: Card) {
  selectedCard.value = card
}

function closeModal() {
  selectedCard.value = null
}

function prevTab() {
  if (activeTabIndex.value > 0) activeTabIndex.value--
}

function nextTab() {
  if (activeTabIndex.value < board.columns.length - 1) activeTabIndex.value++
}

const colorTabMap: Record<string, string> = {
  slate: 'border-slate-400 text-slate-700 dark:text-slate-200',
  blue: 'border-blue-400 text-blue-700 dark:text-blue-300',
  amber: 'border-amber-400 text-amber-700 dark:text-amber-300',
  purple: 'border-purple-400 text-purple-700 dark:text-purple-300',
  emerald: 'border-emerald-400 text-emerald-700 dark:text-emerald-300',
}
</script>

<template>
  <!-- Mobile: Tabs -->
  <div v-if="isMobile" class="flex flex-col h-[calc(100vh-3.5rem)]">
    <!-- Tab Bar -->
    <div class="flex items-center border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2">
      <button
        @click="prevTab"
        :disabled="activeTabIndex === 0"
        class="p-1.5 text-slate-400 disabled:opacity-30"
      >
        <ChevronLeft :size="18" />
      </button>

      <div class="flex-1 flex overflow-x-auto scrollbar-none">
        <button
          v-for="(col, i) in board.columns"
          :key="col.id"
          @click="activeTabIndex = i"
          class="px-3 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-all shrink-0"
          :class="i === activeTabIndex
            ? colorTabMap[col.color]
            : 'border-transparent text-slate-400 dark:text-slate-500'"
        >
          {{ col.title }}
          <span class="ml-1 opacity-60">{{ col.cards.length }}</span>
        </button>
      </div>

      <button
        @click="nextTab"
        :disabled="activeTabIndex === board.columns.length - 1"
        class="p-1.5 text-slate-400 disabled:opacity-30"
      >
        <ChevronRight :size="18" />
      </button>
    </div>

    <!-- Active Column -->
    <div class="flex-1 overflow-y-auto p-3">
      <Transition name="mobile-column" mode="out-in">
        <KanbanColumn
          v-if="activeColumn"
          :key="activeColumn.id"
          :column="activeColumn"
          class="!w-full !max-h-none !bg-transparent"
          @open-card="openCard"
        />
      </Transition>
    </div>
  </div>

  <!-- Desktop / Tablet: Horizontal scroll -->
  <div v-else class="h-[calc(100vh-3.5rem)] overflow-x-auto overflow-y-hidden">
    <div class="flex gap-5 p-5 h-full items-stretch min-w-max">
      <KanbanColumn
        v-for="col in board.columns"
        :key="col.id"
        :column="col"
        @open-card="openCard"
      />
    </div>
  </div>

  <!-- Card Modal -->
  <CardModal
    v-if="selectedCard"
    :card="selectedCard"
    @close="closeModal"
  />
</template>
