# Работа с чатами

Этот файл содержит все методы API для работы с групповыми чатами.

## Содержание

1. [Получение списка чатов](#получение-списка-чатов)
2. [Получение чата по ссылке](#получение-чата-по-ссылке)
3. [Получение информации о чате](#получение-информации-о-чате)
4. [Изменение информации о чате](#изменение-информации-о-чате)
5. [Удаление чата](#удаление-чата)
6. [Действия бота в чате](#действия-бота-в-чате)
7. [Закрепление сообщений](#закрепление-сообщений)
8. [Участники чата](#участники-чата)
9. [Администраторы чата](#администраторы-чата)

---

## Получение списка чатов

### GET /chats

Возвращает список групповых чатов, в которых участвовал бот, информацию о каждом чате и маркер для перехода к следующей странице списка.

#### URL

```
GET https://platform-api.max.ru/chats
```

#### Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `count` | `integer [1-100]` | Нет | Количество запрашиваемых чатов. По умолчанию: 50 |
| `marker` | `integer <int64>` | Нет | Указатель на следующую страницу данных. Для первой страницы передайте null |

#### Пример запроса

```bash
curl -X GET "https://platform-api.max.ru/chats?count=20" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "chats": [
    {
      "chat_id": 123,
      "type": "chat",
      "status": "active",
      "title": "Название чата",
      "icon": { ... },
      "last_event_time": 1737500130100,
      "participants_count": 10,
      "is_public": true
    }
  ],
  "marker": 12345
}
```

#### Связанные модели

- [Chat](../03_data_models/Chat.md)

---

## Получение чата по ссылке

### GET /chats/{chatLink}

Возвращает информацию о групповом чате по его идентификатору из пригласительной ссылки. Символ @ опционален — можно передать `mychat` или `@mychat`.

#### URL

```
GET https://platform-api.max.ru/chats/{chatLink}
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatLink` | `string` | Уникальный идентификатор чата из пригласительной ссылки. Может начинаться с @, содержит латиницу, цифры, _ и -. Формат: `@?[a-zA-Z]+[a-zA-Z0-9-_]*` |

#### Пример запроса

```bash
curl -X GET "https://platform-api.max.ru/chats/mychat" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

См. [Chat](../03_data_models/Chat.md)

---

## Получение информации о чате

### GET /chats/{chatId}

Возвращает информацию о групповом чате по его ID.

#### URL

```
GET https://platform-api.max.ru/chats/{chatId}
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID запрашиваемого чата. Формат: `-?\d+` |

#### Пример запроса

```bash
curl -X GET "https://platform-api.max.ru/chats/123" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

См. [Chat](../03_data_models/Chat.md)

---

## Изменение информации о чате

### PATCH /chats/{chatId}

Позволяет редактировать информацию о групповом чате, включая название, иконку и закреплённое сообщение.

#### URL

```
PATCH https://platform-api.max.ru/chats/{chatId}
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |

#### Тело запроса

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `icon` | `object PhotoAttachmentRequestPayload` \| `null` | Нет | Запрос на прикрепление изображения (все поля являются взаимоисключающими) |
| `title` | `string` \| `null` | Нет | От 1 до 200 символов |
| `pin` | `string` \| `null` | Нет | ID сообщения для закрепления в чате. Чтобы удалить закреплённое сообщение, используйте метод unpin |
| `notify` | `boolean` \| `null` | Нет | По умолчанию: `true`. Если `true`, участники получат системное уведомление об изменении |

#### Пример запроса

```bash
curl -X PATCH "https://platform-api.max.ru/chats/123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
  "icon": { "url": "https://example.com/image.jpg" },
  "title": "Название чата",
  "notify": true
}'
```

#### Формат ответа

См. [Chat](../03_data_models/Chat.md)

---

## Удаление чата

### DELETE /chats/{chatId}

Удаляет групповой чат для всех участников.

#### URL

```
DELETE https://platform-api.max.ru/chats/{chatId}
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |

#### Пример запроса

```bash
curl -X DELETE "https://platform-api.max.ru/chats/123" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "success": true,
  "message": "Чат успешно удален"
}
```

---

## Действия бота в чате

### POST /chats/{chatId}/actions

Позволяет отправлять в групповой чат такие действия бота, как например: «набор текста» или «отправка фото».

#### URL

```
POST https://platform-api.max.ru/chats/{chatId}/actions
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |

#### Тело запроса

| Параметр | Тип | Описание |
|----------|-----|----------|
| `action` | `enum SenderAction` | Действие, отправляемое участникам чата |

#### Возможные значения action

- `"typing_on"` — Бот набирает сообщение
- `"sending_photo"` — Бот отправляет фото
- `"sending_video"` — Бот отправляет видео
- `"sending_audio"` — Бот отправляет аудиофайл
- `"sending_file"` — Бот отправляет файл
- `"mark_seen"` — Бот помечает сообщения как прочитанные

#### Пример запроса

```bash
curl -X POST "https://platform-api.max.ru/chats/123/actions" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
  "action": "typing_on"
}'
```

#### Формат ответа

```json
{
  "success": true,
  "message": "Действие отправлено"
}
```

---

## Закрепление сообщений

### GET /chats/{chatId}/pin

Возвращает закреплённое сообщение в групповом чате.

#### URL

```
GET https://platform-api.max.ru/chats/{chatId}/pin
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |

#### Пример запроса

```bash
curl -X GET "https://platform-api.max.ru/chats/123/pin" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "message": {
    // См. Message
  }
}
```

Может быть `null`, если в чате нет закреплённого сообщения.

---

### PUT /chats/{chatId}/pin

Закрепляет сообщение в групповом чате.

#### URL

```
PUT https://platform-api.max.ru/chats/{chatId}/pin
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата, где должно быть закреплено сообщение |

#### Тело запроса

| Параметр | Тип | Описание |
|----------|-----|----------|
| `message_id` | `string` | ID сообщения, которое нужно закрепить. Соответствует полю `Message.body.mid` |
| `notify` | `boolean` \| `null` | По умолчанию: `true`. Если `true`, участники получат уведомление с системным сообщением о закреплении |

#### Пример запроса

```bash
curl -X PUT "https://platform-api.max.ru/chats/123/pin" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
  "message_id": "msg_123",
  "notify": true
}'
```

#### Формат ответа

```json
{
  "success": true
}
```

---

### DELETE /chats/{chatId}/pin

Удаляет закреплённое сообщение в групповом чате.

#### URL

```
DELETE https://platform-api.max.ru/chats/{chatId}/pin
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата, из которого нужно удалить закреплённое сообщение |

#### Пример запроса

```bash
curl -X DELETE "https://platform-api.max.ru/chats/123/pin" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "success": true
}
```

---

## Участники чата

### GET /chats/{chatId}/members/me

Возвращает информацию о членстве текущего бота в групповом чате. Бот идентифицируется с помощью токена доступа.

#### URL

```
GET https://platform-api.max.ru/chats/{chatId}/members/me
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |

#### Формат ответа

См. [ChatMember](../03_data_models/User.md#chatmember) - расширенная модель User с полями:
- `last_access_time` - время последней активности в чате
- `is_owner` - является ли владельцем
- `is_admin` - является ли администратором
- `join_time` - дата присоединения
- `permissions` - права пользователя
- `alias` - заголовок для отображения

---

### DELETE /chats/{chatId}/members/me

Удаляет бота из участников группового чата.

#### URL

```
DELETE https://platform-api.max.ru/chats/{chatId}/members/me
```

#### Пример запроса

```bash
curl -X DELETE "https://platform-api.max.ru/chats/123/members/me" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "success": true
}
```

---

### GET /chats/{chatId}/members

Возвращает список участников группового чата.

#### URL

```
GET https://platform-api.max.ru/chats/{chatId}/members
```

#### Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `user_ids` | `integer[]` \| `null` | Нет | Список ID пользователей, чье членство нужно получить. Когда этот параметр передан, параметры `count` и `marker` игнорируются |
| `marker` | `integer <int64>` | Нет | Указатель на следующую страницу данных |
| `count` | `integer [1-100]` | Нет | Количество участников, которых нужно вернуть. По умолчанию: 20 |

#### Пример запроса

```bash
curl -X GET "https://platform-api.max.ru/chats/123/members?count=50" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "members": [
    {
      // См. ChatMember
    }
  ],
  "marker": 12345
}
```

---

### POST /chats/{chatId}/members

Добавляет участников в групповой чат. Для этого могут потребоваться дополнительные права.

#### URL

```
POST https://platform-api.max.ru/chats/{chatId}/members
```

#### Тело запроса

| Параметр | Тип | Описание |
|----------|-----|----------|
| `user_ids` | `integer[]` | Массив ID пользователей для добавления в чат |

#### Пример запроса

```bash
curl -X POST "https://platform-api.max.ru/chats/123/members" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
  "user_ids": [456, 789]
}'
```

#### Формат ответа

```json
{
  "success": true
}
```

---

### DELETE /chats/{chatId}/members/{user_id}

Удаляет участника из группового чата. Для этого могут потребоваться дополнительные права.

#### URL

```
DELETE https://platform-api.max.ru/chats/{chatId}/members/{user_id}
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |
| `user_id` | `integer <int64>` | ID пользователя, которого нужно удалить из чата |

#### Параметры запроса (query)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `block` | `boolean` | Если установлено в `true`, пользователь будет заблокирован в чате. Применяется только для чатов с публичной или приватной ссылкой. Игнорируется в остальных случаях |

#### Пример запроса

```bash
curl -X DELETE "https://platform-api.max.ru/chats/123/members/456?block=true" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "success": true
}
```

---

## Администраторы чата

### GET /chats/{chatId}/members/admins

Возвращает список всех администраторов группового чата. Бот должен быть администратором в запрашиваемом чате.

#### URL

```
GET https://platform-api.max.ru/chats/{chatId}/members/admins
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |

#### Формат ответа

```json
{
  "members": [
    {
      // См. ChatMember с is_admin: true
    }
  ],
  "marker": 12345
}
```

---

### POST /chats/{chatId}/members/admins

Возвращает значение `true`, если в групповой чат добавлены все администраторы.

#### URL

```
POST https://platform-api.max.ru/chats/{chatId}/members/admins
```

#### Тело запроса

| Параметр | Тип | Описание |
|----------|-----|----------|
| `admins` | `ChatAdmin[]` | Массив администраторов чата |
| `marker` | `integer <int64>` \| `null` | Указатель на следующую страницу данных |

#### Структура ChatAdmin

```json
{
  "user_id": 456,
  "permissions": [
    "read_all_messages",
    "add_remove_members",
    "add_admins",
    "change_chat_info",
    "pin_message",
    "write"
  ],
  "alias": "Admin"
}
```

#### Возможные права (permissions)

- `"read_all_messages"` — Читать все сообщения
- `"add_remove_members"` — Добавлять/удалять участников
- `"add_admins"` — Добавлять администраторов
- `"change_chat_info"` — Изменять информацию о чате
- `"pin_message"` — Закреплять сообщения
- `"write"` — Писать сообщения
- `"edit_link"` — Изменять ссылку на чат

#### Пример запроса

```bash
curl -X POST "https://platform-api.max.ru/chats/123/members/admins" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
  "admins": [
    {
      "user_id": 456,
      "permissions": [
        "read_all_messages",
        "add_remove_members",
        "write"
      ],
      "alias": "Admin"
    }
  ]
}'
```

#### Формат ответа

```json
{
  "success": true
}
```

---

### DELETE /chats/{chatId}/members/admins/{userId}

Отменяет права администратора у пользователя в групповом чате, лишая его административных привилегий.

#### URL

```
DELETE https://platform-api.max.ru/chats/{chatId}/members/admins/{userId}
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `chatId` | `integer <int64>` | ID чата |
| `userId` | `integer <int64>` | Идентификатор пользователя |

#### Пример запроса

```bash
curl -X DELETE "https://platform-api.max.ru/chats/123/members/admins/456" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "success": true
}
```

---

## Авторизация

Все методы требуют авторизации через заголовок `Authorization: <token>`.

**ВАЖНО**: Передача токена через query-параметры больше не поддерживается.

## Связанные модели данных

- [Chat](../03_data_models/Chat.md) - модель чата
- [User](../03_data_models/User.md) - модель пользователя (включая ChatMember)
- [Message](../03_data_models/Message.md) - модель сообщения

## См. также

- [01_api_overview.md](../01_api_overview.md) - Общая информация об API
- [KB_RULES.md](../KB_RULES.md) - Правила использования базы знаний




