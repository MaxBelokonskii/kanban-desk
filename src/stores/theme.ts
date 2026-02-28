import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import { watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const isDark = useLocalStorage('kanban-theme-dark', false)

  function toggle() {
    isDark.value = !isDark.value
  }

  function apply() {
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  watch(isDark, apply, { immediate: true })

  return { isDark, toggle }
})
