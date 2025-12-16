/**
 * Модуль: Получение информации о чате
 * 
 * GET /chats/{chatId} или GET /chats/{chatLink}
 * 
 * Возвращает информацию о чате.
 */

module.exports = {
  name: 'get_chat',
  label: 'Get Chat',
  description: 'Получить информацию о чате по ID или ссылке',
  type: 'action',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'chat_id',
      type: 'number',
      required: false,
      label: 'Chat ID',
      helpText: 'ID чата'
    },
    {
      name: 'chat_link',
      type: 'text',
      required: false,
      label: 'Chat Link',
      helpText: 'Ссылка на чат'
    }
  ],
  
  async execute($) {
    const { chat_id, chat_link } = $.parameters;
    
    // Валидация: должен быть указан либо chat_id, либо chat_link
    if (!chat_id && !chat_link) {
      throw new Error('Необходимо указать либо Chat ID, либо Chat Link');
    }
    
    const chatIdentifier = chat_id || chat_link;
    
    const response = await $.http.get({
      url: `https://platform-api.max.ru/chats/${chatIdentifier}`,
      headers: {
        'Authorization': $.auth.data.token
      }
    });
    
    return {
      data: [response.data]
    };
  }
};
