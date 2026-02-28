import type { Column } from '../types'

const now = new Date()
const day = (offset: number) => {
  const d = new Date(now)
  d.setDate(d.getDate() + offset)
  return d.toISOString()
}
const past = (offset: number) => day(-offset)

export const defaultColumns: Column[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    color: 'slate',
    cards: [
      {
        id: 'card-1',
        title: 'Исследовать конкурентов',
        description: 'Провести анализ 5 основных конкурентов на рынке. Составить таблицу сравнения функциональности.',
        author: 'Анна',
        createdAt: past(5),
        dueDate: day(7),
        images: [],
        columnId: 'backlog',
      },
      {
        id: 'card-2',
        title: 'Подготовить дизайн-систему',
        description: 'Определить цветовую палитру, типографику, компоненты UI-кита.',
        author: 'Максим',
        createdAt: past(3),
        dueDate: day(10),
        images: [],
        columnId: 'backlog',
      },
    ],
  },
  {
    id: 'todo',
    title: 'To Do',
    color: 'blue',
    cards: [
      {
        id: 'card-3',
        title: 'Настроить CI/CD пайплайн',
        description: 'GitHub Actions: линтинг, тесты, деплой на staging.',
        author: 'Дмитрий',
        createdAt: past(2),
        dueDate: day(2),
        images: [],
        columnId: 'todo',
      },
      {
        id: 'card-4',
        title: 'Написать API-документацию',
        description: 'Swagger/OpenAPI спецификация для всех эндпоинтов.',
        author: 'Елена',
        createdAt: past(1),
        dueDate: day(5),
        images: [],
        columnId: 'todo',
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    color: 'amber',
    cards: [
      {
        id: 'card-5',
        title: 'Реализовать авторизацию',
        description: 'JWT-токены, refresh-токены, middleware для проверки доступа.',
        author: 'Максим',
        createdAt: past(4),
        dueDate: day(0),
        images: [],
        columnId: 'in-progress',
      },
      {
        id: 'card-6',
        title: 'Верстка главной страницы',
        description: 'Hero-секция, блок преимуществ, футер. Адаптив под мобильные.',
        author: 'Анна',
        createdAt: past(3),
        dueDate: day(-1),
        images: [],
        columnId: 'in-progress',
      },
    ],
  },
  {
    id: 'review',
    title: 'Review',
    color: 'purple',
    cards: [
      {
        id: 'card-7',
        title: 'Код-ревью модуля оплаты',
        description: 'Проверить интеграцию со Stripe, обработку ошибок, логирование.',
        author: 'Дмитрий',
        createdAt: past(6),
        dueDate: day(1),
        images: [],
        columnId: 'review',
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    color: 'emerald',
    cards: [
      {
        id: 'card-8',
        title: 'Настроить проект',
        description: 'Vue 3, TypeScript, Vite, Tailwind, ESLint, Prettier.',
        author: 'Максим',
        createdAt: past(7),
        dueDate: null,
        images: [],
        columnId: 'done',
      },
      {
        id: 'card-9',
        title: 'Создать макеты в Figma',
        description: 'Мобильная и десктоп версии, all screens.',
        author: 'Анна',
        createdAt: past(10),
        dueDate: past(2),
        images: [],
        columnId: 'done',
      },
    ],
  },
]
