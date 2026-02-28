import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import { computed } from 'vue'
import type { Card, Column } from '../types'
import { defaultColumns } from '../utils/demo-data'
import { generateId } from '../utils/date'

const STORAGE_KEY = 'kanban-board-data'

export const useBoardStore = defineStore('board', () => {
  const columns = useLocalStorage<Column[]>(STORAGE_KEY, defaultColumns, {
    deep: true,
    listenToStorageChanges: false,
  })

  const allCards = computed(() => columns.value.flatMap((col) => col.cards))

  function findColumn(columnId: string) {
    return columns.value.find((c) => c.id === columnId)
  }

  function findCard(cardId: string): { card: Card; column: Column } | null {
    for (const col of columns.value) {
      const card = col.cards.find((c) => c.id === cardId)
      if (card) return { card, column: col }
    }
    return null
  }

  function addCard(columnId: string, data: Pick<Card, 'title' | 'description' | 'author' | 'dueDate'>) {
    const col = findColumn(columnId)
    if (!col) return

    const card: Card = {
      id: generateId(),
      title: data.title,
      description: data.description,
      author: data.author,
      createdAt: new Date().toISOString(),
      dueDate: data.dueDate,
      images: [],
      columnId,
    }
    col.cards.push(card)
    return card
  }

  function updateCard(cardId: string, updates: Partial<Omit<Card, 'id' | 'createdAt'>>) {
    const result = findCard(cardId)
    if (!result) return

    Object.assign(result.card, updates)

    if (updates.columnId && updates.columnId !== result.column.id) {
      moveCard(cardId, updates.columnId)
    }
  }

  function deleteCard(cardId: string) {
    for (const col of columns.value) {
      const idx = col.cards.findIndex((c) => c.id === cardId)
      if (idx !== -1) {
        col.cards.splice(idx, 1)
        return
      }
    }
  }

  function moveCard(cardId: string, targetColumnId: string, targetIndex?: number) {
    const result = findCard(cardId)
    if (!result) return

    const targetCol = findColumn(targetColumnId)
    if (!targetCol) return

    const sourceIdx = result.column.cards.findIndex((c) => c.id === cardId)
    if (sourceIdx === -1) return

    const removed = result.column.cards.splice(sourceIdx, 1)
    const card = removed[0]
    if (!card) return

    card.columnId = targetColumnId

    if (targetIndex !== undefined) {
      targetCol.cards.splice(targetIndex, 0, card)
    } else {
      targetCol.cards.push(card)
    }

    return targetColumnId
  }

  function resetToDemo() {
    columns.value = JSON.parse(JSON.stringify(defaultColumns))
  }

  return {
    columns,
    allCards,
    findColumn,
    findCard,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    resetToDemo,
  }
})
