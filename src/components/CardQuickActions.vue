<script setup lang="ts">
import { ref } from 'vue'
import { MoreVertical, ArrowRight, Trash2 } from 'lucide-vue-next'
import { onClickOutside } from '@vueuse/core'
import type { Card } from '../types'
import { useBoardStore } from '../stores/board'
import { useConfetti } from '../composables/useConfetti'

const props = defineProps<{
  card: Card
}>()

const board = useBoardStore()
const { celebrate } = useConfetti()
const isOpen = ref(false)
const menuRef = ref<HTMLElement>()

onClickOutside(menuRef, () => {
  isOpen.value = false
})

function toggleMenu(e: Event) {
  e.stopPropagation()
  isOpen.value = !isOpen.value
}

function moveToColumn(columnId: string, e: Event) {
  e.stopPropagation()
  if (columnId === props.card.columnId) return
  board.moveCard(props.card.id, columnId)
  if (columnId === 'done') celebrate()
  isOpen.value = false
}

function deleteCard(e: Event) {
  e.stopPropagation()
  board.deleteCard(props.card.id)
  isOpen.value = false
}

const otherColumns = board.columns.filter((c) => c.id !== props.card.columnId)
</script>

<template>
  <div ref="menuRef" class="relative">
    <button
      @click="toggleMenu"
      class="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
    >
      <MoreVertical :size="14" />
    </button>

    <Transition name="dropdown">
      <div
        v-if="isOpen"
        class="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1.5 z-50"
      >
        <div class="px-3 py-1.5 text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Переместить в
        </div>
        <button
          v-for="col in otherColumns"
          :key="col.id"
          @click="moveToColumn(col.id, $event)"
          class="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
        >
          <ArrowRight :size="12" />
          {{ col.title }}
        </button>

        <div class="border-t border-slate-100 dark:border-slate-700 my-1" />

        <button
          @click="deleteCard"
          class="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <Trash2 :size="12" />
          Удалить
        </button>
      </div>
    </Transition>
  </div>
</template>
