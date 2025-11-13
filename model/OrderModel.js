// OrderModel.js
const OrderModel = (function () {
  let orders = [];
  let nextId = 1;

  function place(order) {
    // order: { customerId, items: [{itemId, name, price, qty, subtotal}], total, date }
    order.id = 'ORD' + String(nextId++).padStart(4, '0');
    order.date = new Date().toISOString();
    orders.push(order);
    return order;
  }

  function getAll() {
    return orders.slice().reverse(); // show recent first
  }

  function getById(id) {
    return orders.find(o => o.id === id) || null;
  }

  return { place, getAll, getById };
})();
