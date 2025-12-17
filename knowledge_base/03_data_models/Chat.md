# Chat - Модель чата

## Описание

Модель представляет групповой чат или диалог в платформе MAX.

## Поля

| Поле | Тип | Описание |
|------|-----|----------|
| `chat_id` | `integer <int64>` | ID чата |
| `type` | `enum ChatType` | Тип чата. Возможные значения: `"chat"` — Групповой чат |
| `status` | `enum ChatStatus` | Статус чата |
| `title` | `string` \| `null` | Отображаемое название чата. Может быть null для диалогов |
| `icon` | `object Image` \| `null` | Иконка чата |
| `last_event_time` | `integer <int64>` | Время последнего события в чате |
| `participants_count` | `integer <int32>` | Количество участников чата. Для диалогов всегда 2 |
| `owner_id` | `integer <int64>` \| `null` (optional) | ID владельца чата |
| `participants` | `object` \| `null` (optional) | Участники чата с временем последней активности. Может быть null, если запрашивается список чатов |
| `is_public` | `boolean` | Доступен ли чат публично (для диалогов всегда false) |
| `link` | `string` \| `null` (optional) | Ссылка на чат |
| `description` | `string` \| `null` | Описание чата |
| `dialog_with_user` | `object UserWithPhoto` \| `null` (optional) | Данные о пользователе в диалоге (только для чатов типа "dialog") |
| `chat_message_id` | `string` \| `null` (optional) | ID сообщения, содержащего кнопку, через которую был инициирован чат |
| `pinned_message` | `object Message` \| `null` (optional) | Закреплённое сообщение в чате (возвращается только при запросе конкретного чата) |

## ChatType

| Значение | Описание |
|----------|----------|
| `"chat"` | Групповой чат |

## ChatStatus

| Значение | Описание |
|----------|----------|
| `"active"` | Бот является активным участником чата |
| `"removed"` | Бот был удалён из чата |
| `"left"` | Бот покинул чат |
| `"closed"` | Чат был закрыт |

## Пример объекта

```json
{
  "chat_id": 123,
  "type": "chat",
  "status": "active",
  "title": "Название чата",
  "icon": {
    "url": "https://example.com/icon.jpg"
  },
  "last_event_time": 1737500130100,
  "participants_count": 10,
  "owner_id": 456,
  "participants": {
    // Участники чата
  },
  "is_public": true,
  "link": "mychat",
  "description": "Описание чата",
  "dialog_with_user": null,
  "chat_message_id": null,
  "pinned_message": {
    // См. Message
  }
}
```

## Использование

Модель `Chat` используется в следующих эндпоинтах:

- `GET /chats` - возвращает массив `Chat`
- `GET /chats/{chatLink}` - возвращает `Chat`
- `GET /chats/{chatId}` - возвращает `Chat`
- `PATCH /chats/{chatId}` - возвращает обновленный `Chat`
- `GET /messages` - сообщения могут содержать `Chat` в поле `recipient`

## См. также

- [User](../03_data_models/User.md) - модель пользователя
- [Message](../03_data_models/Message.md) - модель сообщения
- [Работа с чатами](../02_endpoints/chats.md)
- [Работа с сообщениями](../02_endpoints/messages.md)




