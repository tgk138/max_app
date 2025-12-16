/**
 * Модуль: Удаление сообщения
 * 
 * DELETE /messages
 * 
 * Удаляет сообщение.
 */

module.exports = {
  name: 'delete_message',
  label: 'Delete Message',
  description: 'Удалить сообщение',
  type: 'action',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'message_id',
      type: 'number',
      required: true,
      label: 'Message ID',
      helpText: 'ID сообщения для удаления'
    }
  ],
  
  async execute($) {
    const { message_id } = $.parameters;
    
    const response = await $.http.delete({
      url: 'https://platform-api.max.ru/messages',
      headers: {
        'Authorization': $.auth.data.token,
        'Content-Type': 'application/json'
      },
      data: {
        message_id: message_id
      }
    });
    
    return {
      data: [response.data]
    };
  }
};
