function prepareAddAdminBody(parameters) {
  const body = {};
  
  if (parameters && parameters.user_id && parameters.permissions) {
    const admin = {
      user_id: parseInt(parameters.user_id, 10)
    };
    
    // Parse permissions if string (comma-separated)
    if (typeof parameters.permissions === 'string') {
      admin.permissions = parameters.permissions.split(',').map(p => p.trim()).filter(p => p);
    } else if (Array.isArray(parameters.permissions)) {
      admin.permissions = parameters.permissions;
    }
    
    if (parameters.alias && parameters.alias.trim() !== '') {
      admin.alias = parameters.alias.trim();
    }
    
    body.admins = [admin];
  }
  
  return body;
}
