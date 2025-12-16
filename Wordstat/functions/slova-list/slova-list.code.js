function slovaList(topRequests, delimiter) {
  // Функция для извлечения списка фраз с количеством из topRequests
  // topRequests: массив объектов с полями phrase, count, etc.
  // delimiter: разделитель (по умолчанию ", ")
  // Формат вывода: "фраза (число), фраза (число)"
  
  if (!topRequests || !Array.isArray(topRequests)) {
    return '';
  }
  
  const separator = delimiter || ', ';
  
  // Извлекаем phrase и count, форматируем как "фраза (число)"
  const phrasesWithCount = topRequests
    .filter(item => item && item.phrase)
    .map(item => {
      const phrase = item.phrase || '';
      const count = item.count || item.shows || item.requests || 0;
      return `${phrase} (${count})`;
    })
    .slice(0, 50); // Ограничиваем до 50 фраз
  
  return phrasesWithCount.join(separator);
}
