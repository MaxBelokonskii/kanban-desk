<script setup lang="ts">
import { ref } from 'vue'
import { X } from 'lucide-vue-next'
import { useBoardStore } from '../stores/board'

const props = defineProps<{
  columnId: string
}>()

const emit = defineEmits<{
  added: []
  cancel: []
}>()

const board = useBoardStore()
const title = ref('')
const author = ref('')

function submit() {
  if (!title.value.trim()) return

  board.addCard(props.columnId, {
    title: title.value.trim(),
    description: '',
    author: author.value.trim() || 'Аноним',
    dueDate: null,
  })

  title.value = ''
  author.value = ''
  emit('added')
}
</script>

<template>
  <form @submit.prevent="submit" class="bg-white dark:bg-slate-800 rounded-xl p-3 shadow-sm border border-slate-200 dark:border-slate-700">
    <input
      v-model="title"
      type="text"
      placeholder="Заголовок карточки..."
      class="w-full text-sm bg-transparent border-0 outline-none placeholder-slate-400 dark:placeholder-slate-500 text-slate-800 dark:text-slate-100 mb-2"
      autofocus
    />
    <input
      v-model="author"
      type="text"
      placeholder="Автор (необязательно)"
      class="w-full text-xs bg-transparent border-0 outline-none placeholder-slate-400 dark:placeholder-slate-500 text-slate-600 dark:text-slate-300 mb-3"
    />
    <div class="flex items-center justify-between">
      <button
        type="submit"
        :disabled="!title.trim()"
        class="px-3 py-1.5 text-xs font-medium rounded-lg bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Добавить
      </button>
      <button
        type="button"
        @click="emit('cancel')"
        class="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
      >
        <X :size="16" />
      </button>
    </div>
  </form>
</template>
