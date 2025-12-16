/**
 * Модуль: Получение списка чатов
 * 
 * GET /chats
 * 
 * Возвращает список чатов, в которых участвует бот.
 */

module.exports = {
  name: 'get_chats',
  label: 'Get Chats',
  description: 'Получить список чатов, в которых участвует бот',
  type: 'search',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'count',
      type: 'number',
      required: false,
      label: 'Count',
      default: 50,
      helpText: 'Максимальное количество чатов (1-100)'
    },
    {
      name: 'offset',
      type: 'number',
      required: false,
      label: 'Offset',
      default: 0,
      helpText: 'Смещение для пагинации'
    }
  ],
  
  async execute($) {
    const { count, offset } = $.parameters;
    
    const queryParams = {};
    if (count) queryParams.count = count;
    if (offset) queryParams.offset = offset;
    
    const response = await $.http.get({
      url: 'https://platform-api.max.ru/chats',
      headers: {
        'Authorization': $.auth.data.token
      },
      params: queryParams
    });
    
    return {
      data: response.data.chats || []
    };
  }
};
