# Ответ на callback

## POST /answers

Этот метод используется для отправки ответа после того, как пользователь нажал на кнопку. Ответом может быть обновленное сообщение и/или одноразовое уведомление для пользователя.

## URL

```
POST https://platform-api.max.ru/answers
```

## Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `callback_id` | `string` | Да | Идентификатор кнопки, по которой пользователь кликнул. Бот получает идентификатор как часть Update с типом `message_callback`. От 1 символа. Формат: `^(?!\s*$).+` |

**ВАЖНО**: Можно получить из `GET:/updates` через поле `updates[i].callback.callback_id`.

## Тело запроса

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `message` | `object NewMessageBody` \| `null` | Нет | Заполните это, если хотите изменить текущее сообщение |
| `notification` | `string` \| `null` | Нет | Заполните это, если хотите просто отправить одноразовое уведомление пользователю |

## Пример запроса

```bash
curl -X POST "https://platform-api.max.ru/answers?callback_id=123" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "message": {
      "text": "Спасибо за ваш ответ!",
      "attachments": [
        {
          "type": "photo",
          "payload": {
            "url": "https://example.com/photo.jpg"
          }
        }
      ],
      "notify": true,
      "format": "markdown"
    },
    "notification": "Успешно"
  }'
```

## Формат ответа

```json
{
  "success": true,
  "message": "Ответ успешно отправлен"
}
```

## Сценарии использования

### Обновление сообщения

Если вы хотите обновить сообщение с кнопкой после нажатия:

```json
{
  "message": {
    "text": "Кнопка нажата!",
    "attachments": [
      {
        "type": "inline_keyboard",
        "payload": {
          "buttons": [
            [
              {
                "type": "callback",
                "text": "Нажмите снова",
                "payload": "button_pressed"
              }
            ]
          ]
        }
      }
    ]
  }
}
```

### Только уведомление

Если вы хотите просто показать уведомление без изменения сообщения:

```json
{
  "notification": "Операция выполнена успешно"
}
```

### Комбинация

Можно использовать оба параметра одновременно:

```json
{
  "message": {
    "text": "Сообщение обновлено"
  },
  "notification": "Дополнительное уведомление"
}
```

## Авторизация

Токен передается через заголовок `Authorization: <token>` или `Authorization: Bearer <token>`.

**ВАЖНО**: Передача токена через query-параметры больше не поддерживается.

## Связанные модели данных

- [NewMessageBody](../03_data_models/NewMessageBody.md) - тело нового сообщения
- [Update](../03_data_models/Update.md) - модель обновления (для получения callback_id)

## См. также

- [Получение обновлений](subscriptions.md) - как получить callback_id
- [Примеры клавиатур](../04_examples/keyboard_examples.md) - создание кнопок с callback
- [01_api_overview.md](../01_api_overview.md) - Общая информация об API
- [KB_RULES.md](../KB_RULES.md) - Правила использования базы знаний




