<script setup lang="ts">
import { useThemeStore } from './stores/theme'
import AppHeader from './components/AppHeader.vue'
import KanbanBoard from './components/KanbanBoard.vue'

// Initialize theme
useThemeStore()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1 overflow-hidden">
      <KanbanBoard />
    </main>
  </div>
</template>
