function prepareSendMessageBody(parameters) {
  const body = {};
  
  // Text is required
  if (parameters && parameters.text) {
    body.text = parameters.text;
  }
  
  // Parse Mode -> format (markdown/html)
  if (parameters && parameters.parse_mode && parameters.parse_mode !== '') {
    body.format = parameters.parse_mode;
  }
  
  // Disable Notifications -> notify (inverted: Yes -> false, No -> true, Empty -> undefined)
  if (parameters && parameters.disable_notifications !== undefined && parameters.disable_notifications !== '') {
    body.notify = parameters.disable_notifications === 'true' ? false : true;
  }
  
  // Original Message ID -> link object
  if (parameters && parameters.original_message_id && parameters.original_message_id !== '') {
    body.link = {
      type: "reply",
      mid: parameters.original_message_id
    };
  }
  
  // Reply Markup -> attachments (inline_keyboard)
  if (parameters && parameters.reply_markup && parameters.reply_markup !== '') {
    try {
      const replyMarkup = typeof parameters.reply_markup === 'string' 
        ? JSON.parse(parameters.reply_markup) 
        : parameters.reply_markup;
      
      // Handle inline_keyboard format
      if (replyMarkup && replyMarkup.inline_keyboard && Array.isArray(replyMarkup.inline_keyboard)) {
        body.attachments = [{
          type: 'inline_keyboard',
          payload: {
            buttons: replyMarkup.inline_keyboard
          }
        }];
      }
      // Handle keyboard format (custom reply keyboard)
      else if (replyMarkup && replyMarkup.keyboard && Array.isArray(replyMarkup.keyboard)) {
        // Convert keyboard format to inline_keyboard format
        const buttons = replyMarkup.keyboard.map(row => {
          if (Array.isArray(row)) {
            return row.map(button => {
              if (typeof button === 'string') {
                return {
                  type: 'message',
                  text: button
                };
              }
              return button;
            });
          }
          return row;
        });
        
        body.attachments = [{
          type: 'inline_keyboard',
          payload: {
            buttons: buttons
          }
        }];
      }
    } catch (e) {
      // If JSON parsing fails, ignore reply_markup
      console.error('Failed to parse reply_markup:', e);
    }
  }
  
  return body;
}
