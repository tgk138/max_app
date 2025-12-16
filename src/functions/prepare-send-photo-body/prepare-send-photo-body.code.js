function prepareSendPhotoBody(parameters) {
  const body = {};
  
  // Caption (text) - обязательное поле
  // По документации MAX API, text всегда должен быть в сообщении с фото
  if (parameters && parameters.caption !== undefined && parameters.caption !== null) {
    body.text = String(parameters.caption);
  } else {
    // Если caption не указан, используем пустую строку
    body.text = '';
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
  
  // Photo attachment based on send_by
  // Initialize attachments array
  const attachments = [];
  
  if (parameters) {
    const sendBy = parameters.send_by ? String(parameters.send_by).trim() : '';
    
    // HTTP URL
    if (sendBy === 'url') {
      if (parameters.file_url && String(parameters.file_url).trim() !== '') {
        attachments.push({
          type: 'photo',
          payload: {
            url: String(parameters.file_url).trim()
          }
        });
      }
    }
    // File ID (token)
    else if (sendBy === 'file_id') {
      if (parameters.file_token && String(parameters.file_token).trim() !== '') {
        attachments.push({
          type: 'photo',
          payload: {
            token: String(parameters.file_token).trim()
          }
        });
      }
    }
    // File data - requires upload via /uploads?type=image
    // Process:
    // 1. Use "Upload Image" module to get upload URL (POST /uploads?type=image)
    // 2. Upload file to the received URL using HTTP Request module (multipart/form-data with field "data")
    // 3. Get token from upload response
    // 4. Use token here in file_token parameter
    else if (sendBy === 'file') {
      // If file_token is provided (from upload via /uploads), use it
      if (parameters.file_token && String(parameters.file_token).trim() !== '') {
        attachments.push({
          type: 'photo',
          payload: {
            token: String(parameters.file_token).trim()
          }
        });
      }
    }
    // Fallback: if send_by is not set but file_url exists, try to use URL
    else if (!sendBy && parameters.file_url && String(parameters.file_url).trim() !== '') {
      attachments.push({
        type: 'photo',
        payload: {
          url: String(parameters.file_url).trim()
        }
      });
    }
  }
  
  // Always add attachments if we have any
  if (attachments.length > 0) {
    body.attachments = attachments;
  }
  
  // Reply Markup -> attachments (inline_keyboard)
  if (parameters && parameters.reply_markup && parameters.reply_markup !== '') {
    try {
      const replyMarkup = typeof parameters.reply_markup === 'string' 
        ? JSON.parse(parameters.reply_markup) 
        : parameters.reply_markup;
      
      // Handle inline_keyboard format
      if (replyMarkup && replyMarkup.inline_keyboard && Array.isArray(replyMarkup.inline_keyboard)) {
        if (!body.attachments) {
          body.attachments = [];
        }
        body.attachments.push({
          type: 'inline_keyboard',
          payload: {
            buttons: replyMarkup.inline_keyboard
          }
        });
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
        
        if (!body.attachments) {
          body.attachments = [];
        }
        body.attachments.push({
          type: 'inline_keyboard',
          payload: {
            buttons: buttons
          }
        });
      }
    } catch (e) {
      // If JSON parsing fails, ignore reply_markup
      console.error('Failed to parse reply_markup:', e);
    }
  }
  
  return body;
}
