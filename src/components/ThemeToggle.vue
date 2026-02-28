<script setup lang="ts">
import { useThemeStore } from '../stores/theme'
import { Sun, Moon } from 'lucide-vue-next'

const theme = useThemeStore()
</script>

<template>
  <button
    @click="theme.toggle()"
    class="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 group"
    :title="theme.isDark ? 'Светлая тема' : 'Тёмная тема'"
  >
    <Transition name="fade" mode="out-in">
      <Sun
        v-if="theme.isDark"
        :size="20"
        class="text-amber-400 group-hover:rotate-45 transition-transform duration-300"
      />
      <Moon
        v-else
        :size="20"
        class="text-slate-600 group-hover:-rotate-12 transition-transform duration-300"
      />
    </Transition>
  </button>
</template>
