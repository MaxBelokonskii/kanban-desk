<script setup lang="ts">
import { ref } from 'vue'
import { Upload, X } from 'lucide-vue-next'

const props = defineProps<{
  images: string[]
}>()

const emit = defineEmits<{
  'update:images': [images: string[]]
}>()

const isDragging = ref(false)
const fileInput = ref<HTMLInputElement>()

function handleFiles(files: FileList | null) {
  if (!files) return
  Array.from(files).forEach((file) => {
    if (!file.type.startsWith('image/')) return
    if (file.size > 5 * 1024 * 1024) return // 5MB max

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      emit('update:images', [...props.images, result])
    }
    reader.readAsDataURL(file)
  })
}

function handleDrop(e: DragEvent) {
  isDragging.value = false
  handleFiles(e.dataTransfer?.files ?? null)
}

function removeImage(index: number) {
  const updated = [...props.images]
  updated.splice(index, 1)
  emit('update:images', updated)
}

function openPicker() {
  fileInput.value?.click()
}
</script>

<template>
  <div>
    <!-- Image Grid -->
    <div v-if="images.length > 0" class="grid grid-cols-3 gap-2 mb-3">
      <div
        v-for="(img, i) in images"
        :key="i"
        class="relative group aspect-square rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-700"
      >
        <img :src="img" class="w-full h-full object-cover" />
        <button
          @click="removeImage(i)"
          class="absolute top-1 right-1 p-0.5 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <X :size="12" />
        </button>
      </div>
    </div>

    <!-- Upload Zone -->
    <div
      class="border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors"
      :class="isDragging
        ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20'
        : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'"
      @click="openPicker"
      @dragover.prevent="isDragging = true"
      @dragleave="isDragging = false"
      @drop.prevent="handleDrop"
    >
      <Upload :size="20" class="mx-auto mb-1 text-slate-400" />
      <p class="text-xs text-slate-500 dark:text-slate-400">
        Нажмите или перетащите изображения
      </p>
      <p class="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
        макс. 5 МБ
      </p>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      multiple
      class="hidden"
      @change="handleFiles(($event.target as HTMLInputElement).files)"
    />
  </div>
</template>
