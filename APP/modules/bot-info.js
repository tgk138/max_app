/**
 * Модуль: Получение информации о текущем боте
 * 
 * GET /me
 * 
 * Возвращает информацию о текущем боте, который идентифицируется с помощью токена доступа.
 */

module.exports = {
  name: 'get_bot_info',
  label: 'Get Bot Info',
  description: 'Получить информацию о текущем боте',
  type: 'action',
  connection: 'max-api',
  
  parameters: [
    // Нет параметров - используется только токен из connection
  ],
  
  async execute($) {
    const response = await $.http.get({
      url: 'https://platform-api.max.ru/me',
      headers: {
        'Authorization': $.auth.data.token
      }
    });
    
    return {
      data: [response.data]
    };
  }
};
