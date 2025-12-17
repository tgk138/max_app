function prepareAddMembersBody(parameters) {
  const body = {};
  
  if (parameters && parameters.user_ids) {
    // Convert comma-separated string to array of numbers
    const userIdsStr = parameters.user_ids.toString().trim();
    if (userIdsStr) {
      body.user_ids = userIdsStr.split(',').map(id => {
        const num = parseInt(id.trim(), 10);
        return isNaN(num) ? null : num;
      }).filter(id => id !== null);
    }
  }
  
  return body;
}
