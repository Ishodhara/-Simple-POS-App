// CustomerModel.js
const CustomerModel = (function () {
  let customers = [];
  let nextId = 1;

  function add(customer) {
    customer.id = String(nextId++);
    customers.push(customer);
    return customer;
  }

  function update(id, data) {
    const c = customers.find(x => x.id === id);
    if (!c) return null;
    c.name = data.name;
    c.contact = data.contact;
    c.address = data.address;
    return c;
  }

  function remove(id) {
    const idx = customers.findIndex(x => x.id === id);
    if (idx === -1) return false;
    customers.splice(idx, 1);
    return true;
  }

  function getAll() {
    return customers.slice();
  }

  function getById(id) {
    return customers.find(x => x.id === id) || null;
  }

  // seed for development/demo
  function seed(list) {
    list.forEach(c => add(c));
  }

  return { add, update, remove, getAll, getById, seed };
})();
