// ItemModel.js
const ItemModel = (function () {
  let items = [];
  let nextId = 1;

  function add(item) {
    item.id = String(nextId++);
    item.unitPrice = Number(item.unitPrice);
    item.qty = Number(item.qty);
    items.push(item);
    return item;
  }

  function update(id, data) {
    const it = items.find(x => x.id === id);
    if (!it) return null;
    it.code = data.code;
    it.name = data.name;
    it.unitPrice = Number(data.unitPrice);
    it.qty = Number(data.qty);
    return it;
  }

  function remove(id) {
    const idx = items.findIndex(x => x.id === id);
    if (idx === -1) return false;
    items.splice(idx, 1);
    return true;
  }

  function getAll() {
    return items.slice();
  }

  function getById(id) {
    return items.find(x => x.id === id) || null;
  }

  function reduceStock(id, quantity) {
    const it = getById(id);
    if (!it) return false;
    if (it.qty < quantity) return false;
    it.qty -= quantity;
    return true;
  }

  function seed(list) {
    list.forEach(i => add(i));
  }

  return { add, update, remove, getAll, getById, reduceStock, seed };
})();
