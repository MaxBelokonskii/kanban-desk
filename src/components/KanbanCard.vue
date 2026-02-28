<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, GripVertical, Image as ImageIcon } from 'lucide-vue-next'
import type { Card } from '../types'
import { useDeadline } from '../composables/useDeadline'
import { formatDate } from '../utils/date'
import CardQuickActions from './CardQuickActions.vue'

const props = defineProps<{
  card: Card
}>()

const emit = defineEmits<{
  open: [card: Card]
}>()

const { borderClass, badgeClass, label: deadlineLabel } = useDeadline(() => props.card.dueDate)

const initials = computed(() => {
  const parts = props.card.author.split(' ')
  return parts.map((p) => p[0]).join('').toUpperCase().slice(0, 2)
})

const avatarColor = computed(() => {
  const colors = [
    'bg-blue-500', 'bg-emerald-500', 'bg-amber-500',
    'bg-purple-500', 'bg-rose-500', 'bg-cyan-500',
  ]
  let hash = 0
  for (const ch of props.card.author) hash = (hash * 31 + ch.charCodeAt(0)) | 0
  return colors[Math.abs(hash) % colors.length]
})
</script>

<template>
  <div
    class="group relative bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md dark:shadow-slate-900/30 cursor-grab active:cursor-grabbing transition-all duration-200 hover:-translate-y-0.5"
    :class="borderClass"
    @click="emit('open', card)"
  >
    <!-- Quick actions trigger -->
    <div class="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
      <CardQuickActions :card="card" />
    </div>

    <div class="p-3.5">
      <!-- Grip handle (visual indicator) -->
      <div class="absolute top-3 left-1.5 opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none">
        <GripVertical :size="14" />
      </div>

      <!-- Title -->
      <h3 class="text-sm font-medium text-slate-800 dark:text-slate-100 pr-6 leading-snug mb-2">
        {{ card.title }}
      </h3>

      <!-- Description preview -->
      <p
        v-if="card.description"
        class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3"
      >
        {{ card.description }}
      </p>

      <!-- Images indicator -->
      <div
        v-if="card.images.length > 0"
        class="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500 mb-3"
      >
        <ImageIcon :size="12" />
        <span>{{ card.images.length }}</span>
      </div>

      <!-- Footer: author + deadline -->
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <div
            class="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
            :class="avatarColor"
          >
            {{ initials }}
          </div>
          <span class="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[80px]">
            {{ card.author }}
          </span>
        </div>

        <div
          v-if="card.dueDate"
          class="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-md"
          :class="badgeClass"
        >
          <Calendar :size="10" />
          <span>{{ deadlineLabel || formatDate(card.dueDate) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
