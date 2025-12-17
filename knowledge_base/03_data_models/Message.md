# Message - Модель сообщения

## Описание

Сообщение в чате. Содержит информацию об отправителе, получателе, содержимом и метаданных сообщения.

## Поля

| Поле | Тип | Описание |
|------|-----|----------|
| `sender` | `object User` (optional) | Пользователь, отправивший сообщение |
| `recipient` | `object Recipient` | Получатель сообщения. Может быть пользователем или чатом |
| `timestamp` | `integer <int64>` | Время создания сообщения в формате Unix-time |
| `link` | `object LinkedMessage` \| `null` (optional) | Пересланное или ответное сообщение |
| `body` | `object MessageBody` | Содержимое сообщения. Текст + вложения. Может быть null, если сообщение содержит только пересланное сообщение |
| `stat` | `object MessageStat` \| `null` (optional) | Статистика сообщения |
| `url` | `string` \| `null` (optional) | Публичная ссылка на сообщение. Может быть null для диалогов или не публичных чатов |

## MessageBody

Содержимое сообщения.

| Поле | Тип | Описание |
|------|-----|----------|
| `mid` | `string` | ID сообщения |
| `text` | `string` \| `null` | Текст сообщения |
| `attachments` | `Attachment[]` \| `null` | Вложения сообщения |

## Recipient

Получатель сообщения. Может быть:
- `User` - если сообщение отправлено пользователю
- `Chat` - если сообщение отправлено в чат

## LinkedMessage

Пересланное или ответное сообщение.

## MessageStat

Статистика сообщения (количество прочитавших, реакций и т.д.).

## Пример объекта

```json
{
  "sender": {
    "user_id": 123,
    "first_name": "Иван",
    "username": "ivan_ivanov",
    "is_bot": false,
    "last_activity_time": 1737500130100
  },
  "recipient": {
    "chat_id": 456,
    "type": "chat",
    "title": "Название чата"
  },
  "timestamp": 1737500130100,
  "link": null,
  "body": {
    "mid": "msg_123",
    "text": "Текст сообщения",
    "attachments": [
      {
        "type": "photo",
        "payload": {
          "url": "https://example.com/photo.jpg"
        }
      }
    ]
  },
  "stat": {
    "views": 10,
    "reactions": 5
  },
  "url": "https://max.ru/messages/msg_123"
}
```

## Типы вложений (Attachment)

### Photo

```json
{
  "type": "photo",
  "payload": {
    "url": "https://example.com/photo.jpg"
  }
}
```

### Video

```json
{
  "type": "video",
  "payload": {
    "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
  }
}
```

### Audio

```json
{
  "type": "audio",
  "payload": {
    "token": "audio_token_123"
  }
}
```

### File

```json
{
  "type": "file",
  "payload": {
    "token": "file_token_123"
  }
}
```

### Inline Keyboard

```json
{
  "type": "inline_keyboard",
  "payload": {
    "buttons": [
      [
        {
          "type": "callback",
          "text": "Нажмите",
          "payload": "button_pressed"
        }
      ]
    ]
  }
}
```

## Использование

Модель `Message` используется в следующих эндпоинтах:

- `GET /messages` - возвращает массив `Message`
- `GET /messages/{messageId}` - возвращает `Message`
- `POST /messages` - возвращает созданное `Message`
- `GET /chats/{chatId}/pin` - возвращает закрепленное `Message`
- `GET /updates` - обновления содержат `Message` в поле `message`

## См. также

- [User](../03_data_models/User.md) - модель пользователя (отправитель)
- [Chat](../03_data_models/Chat.md) - модель чата (получатель)
- [NewMessageBody](../03_data_models/NewMessageBody.md) - тело нового сообщения
- [Работа с сообщениями](../02_endpoints/messages.md)
- [Примеры клавиатур](../04_examples/keyboard_examples.md)




