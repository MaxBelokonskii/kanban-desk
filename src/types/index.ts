export interface Card {
  id: string
  title: string
  description: string
  author: string
  createdAt: string
  dueDate: string | null
  images: string[]
  columnId: string
}

export interface Column {
  id: string
  title: string
  color: string
  cards: Card[]
}

export type DeadlineStatus = 'none' | 'safe' | 'warning' | 'urgent' | 'overdue'
