/**
 * Модуль: Получение сообщений
 * 
 * GET /messages
 * 
 * Возвращает информацию о сообщении или массив сообщений из чата.
 */

module.exports = {
  name: 'get_messages',
  label: 'Get Messages',
  description: 'Получить сообщения из чата или по ID',
  type: 'search',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'chat_id',
      type: 'number',
      required: false,
      label: 'Chat ID',
      helpText: 'ID чата для получения сообщений'
    },
    {
      name: 'message_ids',
      type: 'text',
      required: false,
      label: 'Message IDs',
      helpText: 'Список ID сообщений через запятую'
    },
    {
      name: 'from',
      type: 'number',
      required: false,
      label: 'From (Unix timestamp)',
      helpText: 'Время начала для запрашиваемых сообщений'
    },
    {
      name: 'to',
      type: 'number',
      required: false,
      label: 'To (Unix timestamp)',
      helpText: 'Время окончания для запрашиваемых сообщений'
    },
    {
      name: 'count',
      type: 'number',
      required: false,
      label: 'Count',
      default: 50,
      helpText: 'Максимальное количество сообщений (1-100)'
    }
  ],
  
  async execute($) {
    const { chat_id, message_ids, from, to, count } = $.parameters;
    
    // Валидация: должен быть указан либо chat_id, либо message_ids
    if (!chat_id && !message_ids) {
      throw new Error('Необходимо указать либо Chat ID, либо Message IDs');
    }
    
    const queryParams = {};
    if (chat_id) queryParams.chat_id = chat_id;
    if (message_ids) queryParams.message_ids = message_ids;
    if (from) queryParams.from = from;
    if (to) queryParams.to = to;
    if (count) queryParams.count = count;
    
    const response = await $.http.get({
      url: 'https://platform-api.max.ru/messages',
      headers: {
        'Authorization': $.auth.data.token
      },
      params: queryParams
    });
    
    // Если это массив сообщений, возвращаем его
    // Если одно сообщение, оборачиваем в массив
    const messages = Array.isArray(response.data) ? response.data : [response.data];
    
    return {
      data: messages
    };
  }
};
