<script setup lang="ts">
import { ref, watch, computed, nextTick } from 'vue'
import { X, Calendar, User, Clock, Trash2, ChevronDown, Image as ImageIcon } from 'lucide-vue-next'
import { onClickOutside } from '@vueuse/core'
import type { Card } from '../types'
import { useBoardStore } from '../stores/board'
import { useConfetti } from '../composables/useConfetti'
import { useDeadline } from '../composables/useDeadline'
import { formatDateTime } from '../utils/date'
import ImageUploader from './ImageUploader.vue'

const props = defineProps<{
  card: Card
}>()

const emit = defineEmits<{
  close: []
}>()

const board = useBoardStore()
const { celebrate } = useConfetti()
const modalContent = ref<HTMLElement>()
const showStatusDropdown = ref(false)
const statusDropdownRef = ref<HTMLElement>()
const showImageSection = ref(false)

const editTitle = ref(props.card.title)
const editDescription = ref(props.card.description)
const editAuthor = ref(props.card.author)
const editDueDate = ref(props.card.dueDate ? props.card.dueDate.slice(0, 10) : '')
const editColumnId = ref(props.card.columnId)
const editImages = ref([...props.card.images])

const { badgeClass, label: deadlineLabel } = useDeadline(() => editDueDate.value || null)

const currentColumn = computed(() => board.findColumn(editColumnId.value))

onClickOutside(modalContent, () => emit('close'))
onClickOutside(statusDropdownRef, () => {
  showStatusDropdown.value = false
})

watch(
  () => props.card,
  (card) => {
    editTitle.value = card.title
    editDescription.value = card.description
    editAuthor.value = card.author
    editDueDate.value = card.dueDate ? card.dueDate.slice(0, 10) : ''
    editColumnId.value = card.columnId
    editImages.value = [...card.images]
  },
)

function save() {
  const wasDone = editColumnId.value === 'done' && props.card.columnId !== 'done'

  board.updateCard(props.card.id, {
    title: editTitle.value.trim() || props.card.title,
    description: editDescription.value,
    author: editAuthor.value.trim() || props.card.author,
    dueDate: editDueDate.value ? new Date(editDueDate.value).toISOString() : null,
    columnId: editColumnId.value,
    images: editImages.value,
  })

  if (wasDone) {
    nextTick(() => celebrate())
  }

  emit('close')
}

function selectColumn(columnId: string) {
  editColumnId.value = columnId
  showStatusDropdown.value = false
}

function deleteCard() {
  if (confirm('Удалить карточку?')) {
    board.deleteCard(props.card.id)
    emit('close')
  }
}

function handleEsc(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

const colorDotMap: Record<string, string> = {
  slate: 'bg-slate-400',
  blue: 'bg-blue-400',
  amber: 'bg-amber-400',
  purple: 'bg-purple-400',
  emerald: 'bg-emerald-400',
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        @keydown="handleEsc"
      >
        <div
          ref="modalContent"
          class="modal-content bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto transition-all duration-250"
        >
          <!-- Header -->
          <div class="sticky top-0 bg-white dark:bg-slate-800 px-6 pt-5 pb-3 border-b border-slate-100 dark:border-slate-700 flex items-start justify-between z-10">
            <div class="flex-1 pr-4">
              <input
                v-model="editTitle"
                class="text-lg font-semibold bg-transparent border-0 outline-none w-full text-slate-800 dark:text-slate-100 placeholder-slate-400"
                placeholder="Заголовок"
              />
            </div>
            <button
              @click="emit('close')"
              class="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all shrink-0"
            >
              <X :size="18" />
            </button>
          </div>

          <div class="px-6 py-4 space-y-5">
            <!-- Status selector -->
            <div>
              <label class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 block">Статус</label>
              <div ref="statusDropdownRef" class="relative">
                <button
                  @click="showStatusDropdown = !showStatusDropdown"
                  class="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 transition-colors w-full text-left"
                >
                  <div class="w-2 h-2 rounded-full" :class="colorDotMap[currentColumn?.color || 'slate']" />
                  <span class="text-sm text-slate-700 dark:text-slate-200 flex-1">
                    {{ currentColumn?.title || 'Выбрать' }}
                  </span>
                  <ChevronDown :size="14" class="text-slate-400" />
                </button>

                <Transition name="dropdown">
                  <div
                    v-if="showStatusDropdown"
                    class="absolute left-0 top-full mt-1 w-full bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1.5 z-50"
                  >
                    <button
                      v-for="col in board.columns"
                      :key="col.id"
                      @click="selectColumn(col.id)"
                      class="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      :class="col.id === editColumnId ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-slate-700 dark:text-slate-300'"
                    >
                      <div class="w-2 h-2 rounded-full" :class="colorDotMap[col.color]" />
                      {{ col.title }}
                    </button>
                  </div>
                </Transition>
              </div>
            </div>

            <!-- Description -->
            <div>
              <label class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 block">Описание</label>
              <textarea
                v-model="editDescription"
                rows="3"
                class="w-full text-sm bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 px-3 py-2.5 outline-none focus:border-blue-400 dark:focus:border-blue-500 transition-colors resize-none text-slate-700 dark:text-slate-200 placeholder-slate-400"
                placeholder="Добавьте описание..."
              />
            </div>

            <!-- Author & Due Date -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                  <User :size="12" />
                  Автор
                </label>
                <input
                  v-model="editAuthor"
                  class="w-full text-sm bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 px-3 py-2 outline-none focus:border-blue-400 dark:focus:border-blue-500 transition-colors text-slate-700 dark:text-slate-200"
                />
              </div>
              <div>
                <label class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                  <Calendar :size="12" />
                  Дедлайн
                </label>
                <input
                  v-model="editDueDate"
                  type="date"
                  class="w-full text-sm bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 px-3 py-2 outline-none focus:border-blue-400 dark:focus:border-blue-500 transition-colors text-slate-700 dark:text-slate-200"
                />
                <div
                  v-if="deadlineLabel"
                  class="mt-1.5 inline-flex text-[10px] font-medium px-2 py-0.5 rounded-md"
                  :class="badgeClass"
                >
                  {{ deadlineLabel }}
                </div>
              </div>
            </div>

            <!-- Images -->
            <div>
              <button
                @click="showImageSection = !showImageSection"
                class="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 mb-2"
              >
                <ImageIcon :size="12" />
                Изображения
                <span v-if="editImages.length" class="text-blue-500">({{ editImages.length }})</span>
                <ChevronDown :size="12" :class="{ 'rotate-180': showImageSection }" class="transition-transform" />
              </button>
              <Transition name="fade">
                <ImageUploader
                  v-if="showImageSection"
                  :images="editImages"
                  @update:images="editImages = $event"
                />
              </Transition>
            </div>

            <!-- Meta -->
            <div class="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500">
              <Clock :size="10" />
              Создано {{ formatDateTime(props.card.createdAt) }}
            </div>
          </div>

          <!-- Footer -->
          <div class="sticky bottom-0 bg-white dark:bg-slate-800 px-6 py-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <button
              @click="deleteCard"
              class="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
            >
              <Trash2 :size="14" />
              Удалить
            </button>
            <div class="flex items-center gap-2">
              <button
                @click="emit('close')"
                class="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors"
              >
                Отмена
              </button>
              <button
                @click="save"
                class="px-4 py-2 text-xs font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
