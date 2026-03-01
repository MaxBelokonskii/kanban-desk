# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev       # Dev server с HMR (http://localhost:5173)
npm run build     # Type-check (vue-tsc) + production build (vite)
npm run preview   # Preview production build
```

Линтера и тестов в проекте нет — проверка типов выполняется через `vue-tsc -b` в составе `npm run build`.

## Architecture

Vue 3 SPA (Composition API + `<script setup lang="ts">`) — kanban-доска без бэкенда и роутинга. Все данные хранятся в localStorage.

### Stack
- **Vue 3** + **TypeScript** (strict mode) + **Vite**
- **Pinia** — state management с персистенцией в localStorage через `useLocalStorage` из `@vueuse/core`
- **Tailwind CSS** — стилизация, dark mode через class на `<html>`
- **vuedraggable** (SortableJS) — drag-and-drop карточек между колонками
- **lucide-vue-next** — иконки
- **canvas-confetti** — эффект при перемещении карточки в "Done"

### Key directories
- `src/types/` — интерфейсы `Card`, `Column`, `DeadlineStatus`
- `src/stores/` — Pinia stores: `board.ts` (колонки/карточки, CRUD, localStorage persist), `theme.ts` (light/dark)
- `src/composables/` — `useDeadline` (статус/стили дедлайна), `useConfetti` (праздничная анимация)
- `src/utils/` — `date.ts` (форматирование дат, Russian locale), `demo-data.ts` (начальные данные)
- `src/components/` — все Vue-компоненты
- `src/assets/main.css` — Tailwind directives + кастомные анимации (deadline-pulse, drag-and-drop классы, transition groups)

### Data flow
`useBoardStore` — единственный источник истины для колонок и карточек. Карточка содержит `columnId` для привязки к колонке. Перемещение карточки обновляет `columnId` и позицию в массиве `cards` целевой колонки. Store автоматически синхронизируется с localStorage (`kanban-board-data`).

### Component hierarchy
`App` → `AppHeader` + `KanbanBoard` → `KanbanColumn[]` → (`KanbanCard[]` + `AddCardForm`). Клик по карточке открывает `CardModal` (teleport to body). Контекстное меню — `CardQuickActions`.

### Responsive behavior
Mobile (<640px): tab-навигация по колонкам (одна колонка видна). Desktop: горизонтальный скролл всех колонок. Определяется через `useMediaQuery` из `@vueuse/core`.

### Dark mode
Управляется через `useThemeStore` → toggles `dark` class на `<html>`. Tailwind `darkMode: 'class'`. Персистенция в localStorage (`kanban-theme-dark`).

## Conventions

- Все компоненты используют `<script setup lang="ts">` — Composition API only
- Русская локаль для дат и UI-текстов
- Изображения хранятся как base64 data URLs в карточках (максимум 5MB на файл)
- ID генерируются через `generateId()` из `src/utils/date.ts` (timestamp + random)

## Git Conventions

### Формат коммитов
ВАЖНО: При создании коммитов НИКОГДА не используй префикс "auto-claude:" в сообщении коммита.

Формат сообщения коммита:
```
subtask [subtask-id] - [краткое описание]

- Изменённые файлы: [список]
- Верификация: [тип] - passed
- Прогресс фазы: [X]/[Y] subtasks complete
```

Пример:
```
subtask 1-2 - добавить drag-and-drop для карточек

- Изменённые файлы: KanbanBoard.vue, KanbanCard.vue
- Верификация: visual - passed
- Прогресс фазы: 2/5 subtasks complete
```
