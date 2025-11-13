const DB = (function () {
  const customers = [];
  const items = [];
  const orders = [];

  let nextCustomerId = 1;
  let nextItemId = 1;
  let nextOrderId = 1;

  function genCustomerId() { return 'C' + String(nextCustomerId++).padStart(3, '0'); }
  function genItemId() { return 'I' + String(nextItemId++).padStart(3, '0'); }
  function genOrderId() { return 'O' + String(nextOrderId++).padStart(3, '0'); }

  // Customers
  function addCustomer(c) {
    c.id = genCustomerId();
    customers.push(c);
  }
  function updateCustomer(id, data) {
    const idx = customers.findIndex(c => c.id === id);
    if (idx !== -1) customers[idx] = { ...customers[idx], ...data };
  }
  function deleteCustomer(id) {
    const idx = customers.findIndex(c => c.id === id);
    if (idx !== -1) customers.splice(idx, 1);
  }
  function getCustomerById(id) { return customers.find(c => c.id === id); }
  function getAllCustomers() { return customers; }

  // Items
  function addItem(it) {
    it.id = genItemId();
    it.qty = parseInt(it.qty) || 0;
    it.unitPrice = parseFloat(it.unitPrice) || 0;
    items.push(it);
  }
  function updateItem(id, data) {
    const idx = items.findIndex(it => it.id === id);
    if (idx !== -1) items[idx] = { ...items[idx], ...data };
  }
  function deleteItem(id) {
    const idx = items.findIndex(it => it.id === id);
    if (idx !== -1) items.splice(idx, 1);
  }
  function getItemById(id) { return items.find(it => it.id === id); }
  function getAllItems() { return items; }

  // Orders
  function addOrder(order) {
    // Stock check
    for (let it of order.items) {
      const stockItem = getItemById(it.id);
      if (!stockItem || it.qty > stockItem.qty) return { error: `Not enough stock for ${it.name}` };
    }
    // Deduct stock
    order.items.forEach(it => {
      const stockItem = getItemById(it.id);
      stockItem.qty -= it.qty;
    });

    order.id = genOrderId();
    order.date = new Date().toLocaleString();
    orders.push(order);
    return { success: true };
  }

  function getAllOrders() { return orders; }

  return {
    addCustomer, updateCustomer, deleteCustomer, getAllCustomers, getCustomerById,
    addItem, updateItem, deleteItem, getAllItems, getItemById,
    addOrder, getAllOrders
  };
})();
