import { computed } from 'vue'
import type { DeadlineStatus } from '../types'
import { daysUntil } from '../utils/date'

export function useDeadline(dueDate: () => string | null) {
  const status = computed<DeadlineStatus>(() => {
    const d = dueDate()
    if (!d) return 'none'

    const days = daysUntil(d)
    if (days < 0) return 'overdue'
    if (days < 1) return 'urgent'
    if (days <= 3) return 'warning'
    return 'safe'
  })

  const borderClass = computed(() => {
    switch (status.value) {
      case 'safe':
        return 'border-l-4 border-l-emerald-400 dark:border-l-emerald-500'
      case 'warning':
        return 'border-l-4 border-l-amber-400 dark:border-l-amber-500'
      case 'urgent':
        return 'border-l-4 border-l-orange-400 dark:border-l-orange-500 deadline-glow-orange'
      case 'overdue':
        return 'border-l-4 border-l-red-500 dark:border-l-red-400 deadline-pulse'
      default:
        return 'border-l-4 border-l-transparent'
    }
  })

  const badgeClass = computed(() => {
    switch (status.value) {
      case 'safe':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
      case 'warning':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
      case 'urgent':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300'
      case 'overdue':
        return 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
      default:
        return ''
    }
  })

  const label = computed(() => {
    const d = dueDate()
    if (!d) return ''

    const days = daysUntil(d)
    if (days < 0) return `Просрочено ${Math.abs(days)} дн.`
    if (days === 0) return 'Сегодня'
    if (days === 1) return 'Завтра'
    return `${days} дн.`
  })

  return { status, borderClass, badgeClass, label }
}
