# Update - Модель обновления

## Описание

Объект `Update` представляет различные типы событий, произошедших в чате. См. его наследников для конкретных типов обновлений.

## Поля

| Поле | Тип | Описание |
|------|-----|----------|
| `update_type` | `string` | Тип обновления |
| `timestamp` | `integer <int64>` | Unix-время, когда произошло событие |
| `message` | `object Message` | Новое созданное сообщение (для типа `message_created`) |
| `user_locale` | `string` \| `null` (optional) | Текущий язык пользователя в формате IETF BCP 47. Доступно только в диалогах |

## Типы обновлений

### message_created

Создано новое сообщение.

```json
{
  "update_type": "message_created",
  "timestamp": 1737500130100,
  "message": {
    // См. Message
  },
  "user_locale": "ru-RU"
}
```

### message_callback

Пользователь нажал на кнопку с типом `callback`.

```json
{
  "update_type": "message_callback",
  "timestamp": 1737500130100,
  "callback": {
    "callback_id": "123",
    "user": {
      // См. User
    },
    "message": {
      // См. Message
    },
    "payload": "button_pressed"
  },
  "user_locale": "ru-RU"
}
```

### bot_started

Бот был запущен пользователем.

```json
{
  "update_type": "bot_started",
  "timestamp": 1737500130100,
  "user": {
    // См. User
  },
  "user_locale": "ru-RU"
}
```

## Пример объекта

```json
{
  "update_type": "message_created",
  "timestamp": 1737500130100,
  "message": {
    "sender": {
      "user_id": 123,
      "first_name": "Иван",
      "username": "ivan_ivanov",
      "is_bot": false,
      "last_activity_time": 1737500130100
    },
    "recipient": {
      "chat_id": 456,
      "type": "chat"
    },
    "timestamp": 1737500130100,
    "body": {
      "mid": "msg_123",
      "text": "Привет!"
    }
  },
  "user_locale": "ru-RU"
}
```

## Получение обновлений

Обновления можно получать двумя способами:

### 1. Webhook (рекомендуется для production)

Настройте подписку через `POST /subscriptions`. Сервер MAX будет отправлять обновления на ваш URL.

### 2. Long Polling (для разработки)

Используйте `GET /updates` для получения обновлений через долгий опрос.

## Обработка callback

Когда пользователь нажимает на кнопку с типом `callback`, вы получаете обновление типа `message_callback`. Используйте `callback.callback_id` для ответа через `POST /answers`.

Пример обработки:

```json
{
  "update_type": "message_callback",
  "callback": {
    "callback_id": "123",
    "payload": "button_pressed"
  }
}
```

Затем отправьте ответ:

```bash
curl -X POST "https://platform-api.max.ru/answers?callback_id=123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "message": {
      "text": "Кнопка нажата!"
    }
  }'
```

## Использование

Модель `Update` используется в следующих эндпоинтах:

- `GET /updates` - возвращает массив `Update`
- `POST /subscriptions` - настройка получения обновлений через Webhook

## См. также

- [Message](../03_data_models/Message.md) - модель сообщения (содержится в обновлении)
- [User](../03_data_models/User.md) - модель пользователя
- [Подписки и получение обновлений](../02_endpoints/subscriptions.md)
- [Ответ на callback](../02_endpoints/answers.md)
- [Примеры клавиатур](../04_examples/keyboard_examples.md)




