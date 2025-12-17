# Получение информации о видео

## GET /videos/{videoToken}

Возвращает подробную информацию о прикреплённом видео. URL-адреса воспроизведения и дополнительные метаданные.

## URL

```
GET https://platform-api.max.ru/videos/{videoToken}
```

## Параметры запроса (path)

| Параметр | Тип | Описание |
|----------|-----|----------|
| `videoToken` | `string` | Токен видео-вложения. Формат: `[a-zA-Z0-9_\-]+` |

## Пример запроса

```bash
curl -X GET "https://platform-api.max.ru/videos/_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4" \
  -H "Authorization: {access_token}"
```

## Формат ответа

```json
{
  "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4",
  "urls": {
    "download": "https://example.com/video.mp4",
    "stream": "https://example.com/video.m3u8"
  },
  "thumbnail": {
    "url": "https://example.com/thumbnail.jpg"
  },
  "width": 1920,
  "height": 1080,
  "duration": 120
}
```

## Поля ответа

| Поле | Тип | Описание |
|------|-----|----------|
| `token` | `string` | Токен видео-вложения |
| `urls` | `object VideoUrls` \| `null` (optional) | URL-ы для скачивания или воспроизведения видео. Может быть null, если видео недоступно |
| `thumbnail` | `object PhotoAttachmentPayload` \| `null` (optional) | Миниатюра видео |
| `width` | `integer` | Ширина видео |
| `height` | `integer` | Высота видео |
| `duration` | `integer` | Длина видео в секундах |

## Авторизация

Токен передается через заголовок `Authorization: <token>`.

**ВАЖНО**: Передача токена через query-параметры больше не поддерживается.

## См. также

- [Загрузка файлов](uploads.md) - процесс загрузки видео
- [Отправка сообщений](messages.md) - отправка сообщений с видео
- [01_api_overview.md](../01_api_overview.md) - Общая информация об API
- [KB_RULES.md](../KB_RULES.md) - Правила использования базы знаний




