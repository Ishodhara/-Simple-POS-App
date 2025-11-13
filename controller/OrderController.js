const OrderController = (function () {
  const $tbl = $('#tblOrders tbody');
  let cart = [];

  function loadSelects() {
    const customers = DB.getAllCustomers();
    const items = DB.getAllItems();
    const $cus = $('#orderCustomer');
    const $it = $('#orderItem');

    $cus.empty().append('<option value="">Select Customer</option>');
    $it.empty().append('<option value="">Select Item</option>');

    customers.forEach(c => $cus.append(`<option value="${c.id}">${c.name}</option>`));
    items.forEach(i => $it.append(`<option value="${i.id}">${i.name} (Stock: ${i.qty})</option>`));
  }

  function renderOrders() {
    const list = DB.getAllOrders();
    $tbl.empty();
    list.forEach(o => {
      const itemsStr = o.items.map(it => `${it.name} (${it.qty})`).join(', ');
      $tbl.append(`<tr>
        <td>${o.id}</td>
        <td>${o.customer.name}</td>
        <td>${itemsStr}</td>
        <td>Rs.${o.total.toFixed(2)}</td>
        <td>${o.date}</td>
      </tr>`);
    });
    $('#countOrders').text(list.length);
  }

  function renderCart() {
    const $cartList = $('#cartList');
    $cartList.empty();
    let total = 0;
    cart.forEach(it => {
      total += it.unitPrice * it.qty;
      $cartList.append(`<div>${it.name} (${it.qty}) - Rs.${(it.unitPrice * it.qty).toFixed(2)}</div>`);
    });
    $('#orderTotal').text(total.toFixed(2));
  }

  function init() {
    loadSelects();
    renderOrders();

    $('#btnAddToCart').click(function (e) {
      e.preventDefault();
      const itemId = $('#orderItem').val();
      const qty = parseInt($('#orderQty').val());
      const item = DB.getItemById(itemId);

      if (!item || qty <= 0) return Swal.fire('Error', 'Select valid item & quantity', 'error');
      if (qty > item.qty) return Swal.fire('Error', `Only ${item.qty} of ${item.name} available`, 'error');

      const existing = cart.find(it => it.id === item.id);
      if (existing) {
        if (existing.qty + qty > item.qty) return Swal.fire('Error', `Total exceeds stock for ${item.name}`, 'error');
        existing.qty += qty;
      } else cart.push({ ...item, qty });

      renderCart();
      Swal.fire('Added!', 'Item added to cart.', 'success');
    });

    $('#frmOrder').submit(function (e) {
      e.preventDefault();
      const cusId = $('#orderCustomer').val();
      const customer = DB.getCustomerById(cusId);
      if (!customer) return Swal.fire('Error', 'Select a customer', 'error');
      if (!cart.length) return Swal.fire('Error', 'No items in cart', 'error');

      const total = cart.reduce((sum, it) => sum + it.unitPrice * it.qty, 0);
      const result = DB.addOrder({ customer, items: cart, total });
      if (result.error) return Swal.fire('Error', result.error, 'error');

      cart = [];
      renderCart();
      renderOrders();
      loadSelects();
      Swal.fire('Success!', 'Order placed successfully!', 'success');
    });
  }

  return { init, loadSelects, renderOrders };
})();
