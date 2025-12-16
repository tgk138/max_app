/**
 * Connection для MAX Platform API
 * 
 * Авторизация через токен в заголовке Authorization
 */

module.exports = {
  type: 'custom',
  label: 'MAX Platform API Connection',
  fields: [
    {
      name: 'token',
      type: 'text',
      required: true,
      label: 'API Token',
      helpText: 'Токен для доступа к MAX Platform API. Получить можно в разделе: Чат-бот и мини-приложение → Настроить'
    }
  ],
  test: {
    url: 'https://platform-api.max.ru/me',
    method: 'GET',
    headers: {
      'Authorization': '{{token}}'
    }
  }
};
