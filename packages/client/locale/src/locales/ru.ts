import type { CommonKey } from './zh.ts'

/**
 * Russian dictionary for the common namespace, checked complete against
 * the zh key set.
 */
export const ru = {
  'ok': 'ОК',
  'cancel': 'Отмена',
  'close': 'Закрыть',
  'copy': 'Копировать',
  'copied': 'Скопировано',
  'retry': 'Повторить',
  'loading': 'Загрузка…',
  'load.failed': 'Ошибка загрузки',
  'submit': 'Отправить',
  'submitting': 'Отправка…',
  'next': 'Далее',
  'previous': 'Назад',
  'skip': 'Пропустить',
  'delete': 'Удалить',
  'edit': 'Изменить',
  'save': 'Сохранить',
  'search': 'Поиск',
  'more': 'Еще',
  'collapse': 'Свернуть',
  'expand': 'Развернуть',
  'back': 'Назад',
  'unknown': 'Неизвестно',
  'none': 'Нет',
  'truncated': 'Обрезано',
} satisfies Record<CommonKey, string>
