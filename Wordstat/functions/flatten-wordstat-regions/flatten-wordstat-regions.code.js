function flattenWordstatRegions(tree, q, level, limit){
  // Универсальный флэттен дерева регионов Wordstat с толерантностью к схеме.
  // Понимает разные имена полей и контейнеров.
  // tree: объект/массив из /v1/getRegionsTree ИЛИ обёртка { regionsTree | regions | tree | data | items }
  // q: фильтр по названию/ID (substring, case-insensitive)
  // level: 'all' | 'cities' | 'regions' (если в узлах есть type; иначе игнор)
  // limit: максимум элементов (по умолчанию 2000)

  const out = [];
  const max = (typeof limit === 'number' && limit > 0) ? limit : 2000;
  const query = (q || '').toString().trim().toLowerCase();

  // Нормализуем корень, если пришла обёртка
  function unwrapRoot(src){
    if (!src) return src;
    if (Array.isArray(src)) return src;
    // частые варианты контейнеров
    return src.regionsTree || src.regions || src.tree || src.data || src.items || src.nodes || src.children || src;
  }

  function getName(node){
    return (node.name != null ? node.name :
           (node.title != null ? node.title :
           (node.text != null ? node.text :
           (node.label != null ? node.label : '')))) + '';
  }

  function getId(node){
    // поддержка разных имён ключа
    if (node.regionId != null) return node.regionId;
    if (node.region_id != null) return node.region_id;
    if (node.id != null)       return node.id;
    if (node.value != null)    return node.value;
    return null;
  }

  function getType(node){
    // тип узла может не приходить — тогда фильтр по level игнорируется
    return (node.type || node.kind || node.level || '').toString().toLowerCase();
  }

  function getChildren(node){
    const c = node.children || node.regions || node.subregions || node.items || node.nodes || node.childs || [];
    return Array.isArray(c) ? c : [];
  }

  function acceptByLevel(node){
    if (!level || level === 'all') return true;
    const t = getType(node);
    if (!t) return true; // нет типа — не режем
    if (level === 'cities')  return (t === 'city' || t === 'город' || t === 'settlement' || t === 'населённый пункт');
    if (level === 'regions') return (t === 'region' || t === 'область' || t === 'край' || t === 'округ' || t === 'province' || t === 'state' || t === 'area' || t === 'federal_subject');
    return true;
  }

  function matches(label, id){
    if (!query) return true;
    if (label.toLowerCase().indexOf(query) !== -1) return true;
    if (String(id).indexOf(query) !== -1) return true;
    return false;
  }

  function pushItem(node, path){
    const id = getId(node);
    const nm = getName(node);
    if (id == null) return; // без ID смысла нет
    const labelPath = path ? (path + " / " + (nm || id)) : (nm || String(id));
    const label = labelPath + " (" + id + ")";
    if (acceptByLevel(node) && matches(label, id)) {
      out.push({ label: label, value: id });
    }
  }

  function walk(node, path){
    if (!node || typeof node !== 'object') return;
    if (out.length >= max) return;

    const id = getId(node);
    const nm = getName(node);
    const hasSelf = (nm || id != null);

    if (hasSelf && out.length < max) pushItem(node, path);

    const kids = getChildren(node);
    if (kids && kids.length){
      const nextPath = path ? (path + " / " + (nm || "")) : (nm || "");
      for (let i = 0; i < kids.length; i++){
        if (out.length >= max) break;
        walk(kids[i], nextPath);
      }
    }
  }

  const root = unwrapRoot(tree);

  if (Array.isArray(root)) {
    for (let i = 0; i < root.length; i++){
      if (out.length >= max) break;
      walk(root[i], "");
    }
  } else if (root && typeof root === 'object') {
    walk(root, "");
  } else {
    // Ничего подходящего не нашли — вернём пусто
    return [];
  }

  // Дедуп по value
  const seen = {};
  const dedup = [];
  for (let j = 0; j < out.length; j++){
    const v = out[j].value;
    if (!seen[v]) { seen[v] = true; dedup.push(out[j]); }
  }

  // Сортировка по label (case-insensitive)
  dedup.sort(function(a,b){ return a.label.toLowerCase() > b.label.toLowerCase() ? 1 : -1; });

  // Ограничение по max и возврат
  return dedup.slice(0, max);
}