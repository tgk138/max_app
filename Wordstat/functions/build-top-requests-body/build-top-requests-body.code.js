function buildTopRequestsBody(parameters) {
  // Безопасная сборка тела запроса для /topRequests
  // - phrase: строка (обязательное поле API)
  // - numPhrases: число (по умолчанию 50)
  // - regions: массив чисел, отсутствует если регион не выбран
  // - devices: массив со значением или ['all'] по умолчанию

  const phrase = (parameters && parameters.phrase) || '';
  const numPhrases = Number(
    parameters && parameters.numPhrases !== undefined && parameters.numPhrases !== null
      ? parameters.numPhrases
      : 50
  );

  const devicesValue = parameters && parameters.devices ? String(parameters.devices) : 'all';

  const body = {
    phrase,
    numPhrases,
    devices: [devicesValue]
  };

  const regionIdRaw = parameters && parameters.regionId;
  if (regionIdRaw !== undefined && regionIdRaw !== null && String(regionIdRaw).trim() !== '') {
    const regionNum = Number(regionIdRaw);
    if (!Number.isNaN(regionNum)) {
      body.regions = [regionNum];
    }
  }

  return body;
}