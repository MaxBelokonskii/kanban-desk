<script setup lang="ts">
import { ref } from 'vue'
import draggable from 'vuedraggable'
import { Plus } from 'lucide-vue-next'
import type { Card, Column } from '../types'
import { useConfetti } from '../composables/useConfetti'
import KanbanCard from './KanbanCard.vue'
import AddCardForm from './AddCardForm.vue'

const props = defineProps<{
  column: Column
}>()

const emit = defineEmits<{
  openCard: [card: Card]
}>()

const { celebrate } = useConfetti()
const showAddForm = ref(false)
const isDragOver = ref(false)

const colorMap: Record<string, string> = {
  slate: 'bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300',
  blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300',
  amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
  purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300',
  emerald: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300',
}

const dotColorMap: Record<string, string> = {
  slate: 'bg-slate-400 dark:bg-slate-500',
  blue: 'bg-blue-400 dark:bg-blue-500',
  amber: 'bg-amber-400 dark:bg-amber-500',
  purple: 'bg-purple-400 dark:bg-purple-500',
  emerald: 'bg-emerald-400 dark:bg-emerald-500',
}

function onDragChange(evt: any) {
  if (evt.added && props.column.id === 'done') {
    celebrate()
  }
  if (evt.added) {
    const card = evt.added.element as Card
    card.columnId = props.column.id
  }
}

function handleCardAdded() {
  showAddForm.value = false
}
</script>

<template>
  <div
    class="flex flex-col bg-slate-100/60 dark:bg-slate-800/40 rounded-2xl w-[300px] sm:w-[280px] shrink-0 max-h-full transition-all duration-200"
    :class="{ 'column-drag-over': isDragOver }"
  >
    <!-- Column Header -->
    <div class="px-4 pt-4 pb-2 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <div class="w-2 h-2 rounded-full" :class="dotColorMap[column.color]" />
        <h2 class="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {{ column.title }}
        </h2>
        <span
          class="text-xs font-medium px-1.5 py-0.5 rounded-md"
          :class="colorMap[column.color]"
        >
          {{ column.cards.length }}
        </span>
      </div>
      <button
        @click="showAddForm = !showAddForm"
        class="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-all"
        title="Добавить карточку"
      >
        <Plus :size="16" />
      </button>
    </div>

    <!-- Add Card Form -->
    <Transition name="fade">
      <div v-if="showAddForm" class="px-3 pb-2">
        <AddCardForm
          :column-id="column.id"
          @added="handleCardAdded"
          @cancel="showAddForm = false"
        />
      </div>
    </Transition>

    <!-- Cards List -->
    <div class="flex-1 overflow-y-auto px-3 pb-3 min-h-[60px]">
      <draggable
        :list="column.cards"
        group="kanban"
        item-key="id"
        :animation="200"
        ghost-class="sortable-ghost"
        chosen-class="sortable-chosen"
        drag-class="sortable-drag"
        class="space-y-2.5 min-h-[40px]"
        @change="onDragChange"
        @start="isDragOver = false"
      >
        <template #item="{ element }">
          <KanbanCard
            :card="element"
            @open="emit('openCard', $event)"
          />
        </template>
      </draggable>
    </div>
  </div>
</template>
