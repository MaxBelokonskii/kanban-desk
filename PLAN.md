# Kanban Desk — Vue 3 Kanban Board Application

## Context
Создание полноценного Kanban-борда с нуля на Vue 3. Приложение должно быть красивым, адаптивным, с drag-and-drop, светлой/темной темой и плавными анимациями.

## Стек технологий

| Технология | Обоснование |
|---|---|
| **Vue 3 + TypeScript** | Composition API, type safety |
| **Vite** | Быстрая сборка, HMR |
| **Tailwind CSS v3** | Утилитарный подход, встроенная поддержка dark mode, отличная адаптивность |
| **Pinia** | Стандартный state management для Vue 3 |
| **vuedraggable@next** | Обёртка SortableJS для Vue 3, поддержка touch и cross-list DnD |
| **canvas-confetti** | Легковесная библиотека для праздничных эффектов |
| **lucide-vue-next** | Чистые современные иконки |
| **@vueuse/core** | Полезные composables (useLocalStorage, useMediaQuery и т.д.) |

## Особая фишка: "Deadline Pulse" + Celebration

**Deadline Pulse** — карточки визуально показывают срочность через анимированные границы:
- `> 3 дня` — спокойный зелёный бордер
- `1-3 дня` — жёлтый/янтарный бордер
- `< 1 дня` — оранжевый бордер с мягким свечением
- `Просрочено` — красный пульсирующий бордер (CSS animation)
- `Без дедлайна` — обычная карточка

**Celebration** — при перемещении карточки в колонку "Done" запускается confetti-анимация.

## Структура проекта

```
kanban-desk/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── src/
│   ├── main.ts
│   ├── App.vue
│   ├── assets/
│   │   └── main.css
│   ├── types/
│   │   └── index.ts
│   ├── stores/
│   │   ├── board.ts
│   │   └── theme.ts
│   ├── composables/
│   │   ├── useDeadline.ts
│   │   └── useConfetti.ts
│   ├── components/
│   │   ├── AppHeader.vue
│   │   ├── KanbanBoard.vue
│   │   ├── KanbanColumn.vue
│   │   ├── KanbanCard.vue
│   │   ├── CardModal.vue
│   │   ├── CardQuickActions.vue
│   │   ├── AddCardForm.vue
│   │   ├── ThemeToggle.vue
│   │   └── ImageUploader.vue
│   └── utils/
│       ├── date.ts
│       └── demo-data.ts
```

## Модель данных

```typescript
interface Card {
  id: string
  title: string
  description: string
  author: string
  createdAt: string      // ISO
  dueDate: string | null // ISO
  images: string[]       // base64 data URLs
  columnId: string
}

interface Column {
  id: string
  title: string
  color: string          // Tailwind color name (blue, amber, emerald)
  cards: Card[]
}
```

Колонки по умолчанию: **Backlog**, **To Do**, **In Progress**, **Review**, **Done**

## Адаптивный дизайн

| Breakpoint | Поведение |
|---|---|
| **Desktop (≥1024px)** | Все колонки в ряд, горизонтальный скролл если не влезают |
| **Tablet (640-1023px)** | Колонки в горизонтальном скролле, ужатые карточки |
| **Mobile (<640px)** | Табы с именами колонок сверху, одна активная колонка отображается, свайп между колонками |

## Дизайн

- **Минималистичный**: много воздуха, скруглённые углы (rounded-xl), мягкие тени
- **Светлая тема**: white/gray-50 фон, серые бордеры, цветные акценты колонок
- **Тёмная тема**: slate-900/slate-800, приглушённые акценты, subtle borders
- **Шрифт**: Inter (через Google Fonts) или system stack
- **Карточки**: белые (dark: slate-800), hover-эффект приподнятия, аватар автора (инициалы), компактные метаданные
- **Иконки**: Lucide — чистые, тонкие линии

## Анимации

1. **Drag & Drop**: плавный ghost-элемент, подсветка целевой колонки
2. **Card transitions**: TransitionGroup для добавления/удаления карточек (fade + slide)
3. **Modal**: scale + fade open/close
4. **Theme switch**: transition-colors на body (300ms)
5. **Deadline Pulse**: CSS keyframe animation для пульсации красного бордера
6. **Confetti**: canvas-confetti burst при завершении задачи
7. **Quick actions menu**: dropdown с fade/scale

## Функциональность карточки — 3 способа смены статуса

1. **Drag & Drop** — перетаскивание между колонками на доске
2. **Внутри модалки** — Select/Dropdown для выбора статуса в полной карточке
3. **Quick Actions** — выпадающее меню (⋮) на карточке, пункт "Переместить в..."

## Персистентность

localStorage через @vueuse/core `useLocalStorage` для:
- Данные доски (колонки + карточки)
- Тема (light/dark)

## Демо-данные

При первом запуске — заполнение доски demo-карточками для наглядности.

## План реализации (порядок)

### Шаг 1: Инициализация проекта
- `npm create vite@latest . -- --template vue-ts`
- Установка зависимостей: tailwindcss, postcss, autoprefixer, pinia, vuedraggable@next, canvas-confetti, lucide-vue-next, @vueuse/core
- Конфигурация Tailwind (dark mode: 'class'), PostCSS, TypeScript

### Шаг 2: Базовая инфраструктура
- Types (Card, Column)
- Pinia stores (board + theme)
- Утилиты (date formatting, demo data)
- Composables (useDeadline, useConfetti)
- main.css с Tailwind directives + custom animations

### Шаг 3: Layout и тема
- App.vue — основной layout
- AppHeader.vue — заголовок + ThemeToggle
- ThemeToggle.vue — переключатель темы

### Шаг 4: Kanban Board
- KanbanBoard.vue — контейнер доски с адаптивностью (desktop columns / mobile tabs)
- KanbanColumn.vue — колонка с vuedraggable, счётчик карточек
- KanbanCard.vue — карточка с deadline pulse, hover эффект, quick actions trigger

### Шаг 5: Действия с карточками
- AddCardForm.vue — форма добавления карточки (встроенная в колонку)
- CardModal.vue — полная карточка: редактирование, смена статуса, галерея изображений
- CardQuickActions.vue — дропдаун меню быстрых действий
- ImageUploader.vue — загрузка изображений (base64)

### Шаг 6: Полировка
- Все анимации и transitions
- Confetti эффект при завершении
- Deadline Pulse стили
- Адаптивность (проверка всех брейкпоинтов)
- Финальная проверка

## Верификация
1. `npm run dev` — запуск dev-сервера
2. Проверка в браузере: DnD карточек, смена статуса 3-мя способами, создание/редактирование карточек
3. Переключение темы
4. Resize окна для проверки адаптивности
5. `npm run build` — проверка сборки без ошибок
