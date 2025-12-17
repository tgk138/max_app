# Работа с сообщениями

Этот файл содержит все методы API для работы с сообщениями.

## Содержание

1. [Получение сообщений](#получение-сообщений)
2. [Отправка сообщения](#отправка-сообщения)
3. [Редактирование сообщения](#редактирование-сообщения)
4. [Удаление сообщения](#удаление-сообщения)
5. [Получение сообщения по ID](#получение-сообщения-по-id)

---

## Получение сообщений

### GET /messages

Метод возвращает информацию о сообщении или массив сообщений из чата. Для выполнения запроса нужно указать один из параметров — `chat_id` или `message_ids`:

- `chat_id` — метод возвращает массив сообщений из указанного чата. Сообщения возвращаются в обратном порядке: последние сообщения будут первыми в массиве
- `message_ids` — метод возвращает информацию о запрошенных сообщениях. Можно указать один идентификатор или несколько

#### URL

```
GET https://platform-api.max.ru/messages
```

#### Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `chat_id` | `integer <int64>` | Да* | ID чата, чтобы получить сообщения из определённого чата. Обязательный параметр, если не указан `message_ids` |
| `message_ids` | `string` | Да* | Список ID сообщений, которые нужно получить (через запятую). Обязательный параметр, если не указан `chat_id` |
| `from` | `integer <int64>` | Нет | Время начала для запрашиваемых сообщений (в формате Unix timestamp) |
| `to` | `integer <int64>` | Нет | Время окончания для запрашиваемых сообщений (в формате Unix timestamp) |
| `count` | `integer [1-100]` | Нет | Максимальное количество сообщений в ответе. По умолчанию: 50 |

\* Один из параметров (`chat_id` или `message_ids`) обязателен

#### Пример запроса с chat_id

```bash
curl -X GET "https://platform-api.max.ru/messages?chat_id=123" \
  -H "Authorization: {access_token}"
```

#### Пример запроса с message_ids

```bash
curl -X GET "https://platform-api.max.ru/messages?message_ids=msg1,msg2" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "messages": [
    {
      // См. Message
    }
  ]
}
```

---

## Отправка сообщения

### POST /messages

Отправляет сообщение в чат.

#### URL

```
POST https://platform-api.max.ru/messages
```

#### Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `user_id` | `integer <int64>` | Нет | Если вы хотите отправить сообщение пользователю, укажите его ID |
| `chat_id` | `integer <int64>` | Нет | Если сообщение отправляется в чат, укажите его ID |
| `disable_link_preview` | `boolean` | Нет | Если `false`, сервер не будет генерировать превью для ссылок в тексте сообщения |

#### Тело запроса

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `text` | `string` \| `null` | Нет | Новый текст сообщения. До 4000 символов |
| `attachments` | `AttachmentRequest[]` \| `null` | Нет | Вложения сообщения. Если пусто, все вложения будут удалены |
| `link` | `object NewMessageLink` \| `null` | Нет | Ссылка на сообщение |
| `notify` | `boolean` | Нет | Если `false`, участники чата не будут уведомлены. По умолчанию: `true` |
| `format` | `enum TextFormat` \| `null` | Нет | Если установлен, текст сообщения будет форматирован данным способом. Возможные значения: `"markdown"`, `"html"` |

#### Пример запроса

```bash
curl -X POST "https://platform-api.max.ru/messages?user_id=456" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
  "text": "Это сообщение с кнопкой-ссылкой",
  "attachments": [
    {
      "type": "inline_keyboard",
      "payload": {
        "buttons": [
          [
            {
              "type": "link",
              "text": "Откройте сайт",
              "url": "https://example.com"
            }
          ]
        ]
      }
    }
  ],
  "format": "markdown"
}'
```

#### Формат ответа

```json
{
  "message": {
    // См. Message
  }
}
```

#### Связанные разделы

- [Примеры клавиатур](../04_examples/keyboard_examples.md)
- [Примеры форматирования](../04_examples/formatting_examples.md)
- [NewMessageBody](../03_data_models/NewMessageBody.md)

---

## Редактирование сообщения

### PUT /messages

Редактирует сообщение в чате. Если поле `attachments` равно `null`, вложения текущего сообщения не изменяются. Если в этом поле передан пустой список, все вложения будут удалены.

#### URL

```
PUT https://platform-api.max.ru/messages
```

#### Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `message_id` | `string` | Да | ID редактируемого сообщения. От 1 символа |

#### Тело запроса

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `text` | `string` \| `null` | Нет | Новый текст сообщения. До 4000 символов |
| `attachments` | `AttachmentRequest[]` \| `null` | Нет | Вложения сообщения. Если пусто, все вложения будут удалены |
| `link` | `object NewMessageLink` \| `null` | Нет | Ссылка на сообщение |
| `notify` | `boolean` | Нет | Если `false`, участники чата не будут уведомлены. По умолчанию: `true` |
| `format` | `enum TextFormat` \| `null` | Нет | Если установлен, текст сообщения будет форматирован данным способом. Возможные значения: `"markdown"`, `"html"` |

#### Пример запроса

```bash
curl -X PUT "https://platform-api.max.ru/messages?message_id=msg_123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
  "text": "Изменённый текст сообщения"
}'
```

#### Формат ответа

```json
{
  "success": true,
  "message": "Сообщение успешно обновлено"
}
```

---

## Удаление сообщения

### DELETE /messages

Удаляет сообщение в диалоге или чате, если бот имеет разрешение на удаление сообщений.

#### URL

```
DELETE https://platform-api.max.ru/messages
```

#### Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `message_id` | `string` | Да | ID удаляемого сообщения. От 1 символа |

#### Пример запроса

```bash
curl -X DELETE "https://platform-api.max.ru/messages?message_id=msg_123" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "success": true,
  "message": "Сообщение успешно удалено"
}
```

---

## Получение сообщения по ID

### GET /messages/{messageId}

Возвращает сообщение по его ID.

#### URL

```
GET https://platform-api.max.ru/messages/{messageId}
```

#### Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `messageId` | `string` | ID сообщения (mid), чтобы получить одно сообщение в чате. Формат: `[a-zA-Z0-9_\-]+` |

#### Пример запроса

```bash
curl -X GET "https://platform-api.max.ru/messages/msg_123" \
  -H "Authorization: {access_token}"
```

#### Формат ответа

```json
{
  "sender": {
    // См. User
  },
  "recipient": {
    // См. Recipient
  },
  "timestamp": 1737500130100,
  "link": {
    // См. LinkedMessage
  },
  "body": {
    // См. MessageBody
  },
  "stat": {
    // См. MessageStat
  },
  "url": "https://max.ru/messages/msg_123"
}
```

#### Поля ответа

| Поле | Тип | Описание |
|------|-----|----------|
| `sender` | `object User` (optional) | Пользователь, отправивший сообщение |
| `recipient` | `object Recipient` | Получатель сообщения. Может быть пользователем или чатом |
| `timestamp` | `integer <int64>` | Время создания сообщения в формате Unix-time |
| `link` | `object LinkedMessage` \| `null` (optional) | Пересланное или ответное сообщение |
| `body` | `object MessageBody` | Содержимое сообщения. Текст + вложения. Может быть null, если сообщение содержит только пересланное сообщение |
| `stat` | `object MessageStat` \| `null` (optional) | Статистика сообщения |
| `url` | `string` \| `null` (optional) | Публичная ссылка на сообщение. Может быть null для диалогов или не публичных чатов |

---

## Авторизация

Все методы требуют авторизации через заголовок `Authorization: <token>`.

**ВАЖНО**: Передача токена через query-параметры больше не поддерживается.

## Связанные модели данных

- [Message](../03_data_models/Message.md) - модель сообщения
- [NewMessageBody](../03_data_models/NewMessageBody.md) - тело нового сообщения
- [User](../03_data_models/User.md) - модель пользователя

## См. также

- [Примеры клавиатур](../04_examples/keyboard_examples.md)
- [Примеры форматирования](../04_examples/formatting_examples.md)
- [01_api_overview.md](../01_api_overview.md) - Общая информация об API
- [KB_RULES.md](../KB_RULES.md) - Правила использования базы знаний




