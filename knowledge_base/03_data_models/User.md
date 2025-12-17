# User - Модель пользователя

Объект, описывающий пользователя. Имеет несколько вариаций (наследований):
- `User` - базовая модель
- `UserWithPhoto` - пользователь с фото
- `BotInfo` - информация о боте
- `ChatMember` - участник чата

## Базовая модель User

### Поля

| Поле | Тип | Описание |
|------|-----|----------|
| `user_id` | `integer <int64>` | ID пользователя |
| `first_name` | `string` | Отображаемое имя пользователя |
| `last_name` | `string` \| `null` | Отображаемая фамилия пользователя |
| `name` | `string` \| `null` (optional) | **Устаревшее поле, скоро будет удалено** |
| `username` | `string` \| `null` | Уникальное публичное имя пользователя. Может быть null, если пользователь недоступен или имя не задано |
| `is_bot` | `boolean` | `true`, если пользователь является ботом |
| `last_activity_time` | `integer <int64>` | Время последней активности пользователя в MAX (Unix-время в миллисекундах). Может быть неактуальным, если пользователь отключил статус "онлайн" в настройках |

### Пример объекта

```json
{
  "user_id": 123,
  "first_name": "Иван",
  "last_name": "Иванов",
  "name": "Иван Иванов",
  "username": "ivan_ivanov",
  "is_bot": false,
  "last_activity_time": 1737500130100
}
```

## UserWithPhoto

Расширяет `User` следующими полями:

| Поле | Тип | Описание |
|------|-----|----------|
| `avatar_url` | `string` (optional) | URL аватара |
| `full_avatar_url` | `string` (optional) | URL аватара большего размера |

## BotInfo

Расширяет `User` следующими полями:

| Поле | Тип | Описание |
|------|-----|----------|
| `description` | `string` \| `null` (optional) | Описание пользователя. Может быть null, если пользователь его не заполнил. До 16000 символов |
| `avatar_url` | `string` (optional) | URL аватара |
| `full_avatar_url` | `string` (optional) | URL аватара большего размера |
| `commands` | `BotCommand[]` \| `null` (optional) | Команды, поддерживаемые ботом. До 32 элементов |

### Структура BotCommand

```json
{
  "command": "start",
  "description": "Начать работу с ботом"
}
```

## ChatMember

Расширяет `User` следующими полями (используется для участников чата):

| Поле | Тип | Описание |
|------|-----|----------|
| `last_access_time` | `integer <int64>` | Время последней активности пользователя в чате. Может быть устаревшим для суперчатов (равно времени вступления) |
| `is_owner` | `boolean` | Является ли пользователь владельцем чата |
| `is_admin` | `boolean` | Является ли пользователь администратором чата |
| `join_time` | `integer <int64>` | Дата присоединения к чату в формате Unix time |
| `permissions` | `ChatAdminPermission[]` \| `null` | Перечень прав пользователя |
| `alias` | `string` (optional) | Заголовок, который будет показан на клиенте |

### ChatAdminPermission

Возможные значения прав:

- `"read_all_messages"` — Читать все сообщения
- `"add_remove_members"` — Добавлять/удалять участников
- `"add_admins"` — Добавлять администраторов
- `"change_chat_info"` — Изменять информацию о чате
- `"pin_message"` — Закреплять сообщения
- `"write"` — Писать сообщения
- `"edit_link"` — Изменять ссылку на чат

### Пример ChatMember

```json
{
  "user_id": 123,
  "first_name": "Иван",
  "last_name": "Иванов",
  "username": "ivan_ivanov",
  "is_bot": false,
  "last_activity_time": 1737500130100,
  "last_access_time": 1737500130100,
  "is_owner": false,
  "is_admin": true,
  "join_time": 1737000000000,
  "permissions": [
    "read_all_messages",
    "add_remove_members",
    "write"
  ],
  "alias": "Администратор"
}
```

**Примечание**: Если пользователь администратор или владелец и ему не установлено название `alias`, то поле не передаётся, клиенты на своей стороне подменят на "владелец" или "админ".

## Использование

Модель `User` используется в следующих эндпоинтах:

- `GET /me` - возвращает `BotInfo`
- `GET /chats/{chatId}/members/me` - возвращает `ChatMember`
- `GET /chats/{chatId}/members` - возвращает массив `ChatMember`
- `GET /messages` - сообщения содержат `User` в поле `sender`
- `GET /messages/{messageId}` - сообщение содержит `User` в поле `sender`

## См. также

- [Chat](../03_data_models/Chat.md) - модель чата
- [Message](../03_data_models/Message.md) - модель сообщения
- [Получение информации о боте](../02_endpoints/bot_info.md)
- [Работа с чатами](../02_endpoints/chats.md)
- [Работа с сообщениями](../02_endpoints/messages.md)




