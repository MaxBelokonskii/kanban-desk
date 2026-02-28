<script setup lang="ts">
import { LayoutDashboard, RotateCcw } from 'lucide-vue-next'
import { useBoardStore } from '../stores/board'
import ThemeToggle from './ThemeToggle.vue'

const board = useBoardStore()

function handleReset() {
  if (confirm('Сбросить доску к демо-данным?')) {
    board.resetToDemo()
  }
}
</script>

<template>
  <header class="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700/50">
    <div class="max-w-[1920px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
          <LayoutDashboard :size="18" />
        </div>
        <h1 class="text-lg font-semibold text-slate-800 dark:text-slate-100">
          Kanban Desk
        </h1>
      </div>

      <div class="flex items-center gap-2">
        <button
          @click="handleReset"
          class="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
          title="Сбросить доску"
        >
          <RotateCcw :size="18" />
        </button>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
