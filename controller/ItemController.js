const ItemController = (function () {
  const $tbl = $('#tblItems tbody');
  const modalEl = document.getElementById('itemModal');
  const modal = new bootstrap.Modal(modalEl);

  function render() {
    const list = DB.getAllItems();
    $tbl.empty();
    list.forEach((it, i) => {
      $tbl.append(`
        <tr>
          <td>${i + 1}</td>
          <td>${it.id}</td>
          <td>${it.name}</td>
          <td>${it.unitPrice.toFixed(2)}</td>
          <td>${it.qty}</td>
          <td>
            <button class="btn btn-sm btn-primary btn-edit" data-id="${it.id}">Edit</button>
            <button class="btn btn-sm btn-danger btn-del" data-id="${it.id}">Delete</button>
          </td>
        </tr>
      `);
    });
    $('#countItems').text(list.length);
  }

  function bindEvents() {
    $('#btnAddItem').on('click', () => {
      $('#itemForm')[0].reset();
      $('#itemId').val('');
      $('#itemModalTitle').text('Add Item');
      modal.show();
    });

    $('#itemForm').on('submit', function (e) {
      e.preventDefault();
      const id = $('#itemId').val();
      const name = $('#itemName').val().trim();
      const price = parseFloat($('#itemPrice').val());
      const qty = parseInt($('#itemQty').val());

      if (!name || price <= 0 || qty < 0) return Swal.fire('Error', 'Invalid item details', 'error');

      if (id) DB.updateItem(id, { name, unitPrice: price, qty });
      else DB.addItem({ name, unitPrice: price, qty });

      render();
      OrderController.loadSelects();
      modal.hide();
      Swal.fire('Success!', id ? 'Item updated!' : 'Item added!', 'success');
    });

    $tbl.on('click', '.btn-edit', function () {
      const id = $(this).data('id');
      const it = DB.getItemById(id);
      if (!it) return;
      $('#itemModalTitle').text('Edit Item');
      $('#itemId').val(it.id);
      $('#itemCode').val(it.id);
      $('#itemName').val(it.name);
      $('#itemPrice').val(it.unitPrice);
      $('#itemQty').val(it.qty);
      modal.show();
    });

    $tbl.on('click', '.btn-del', function () {
      const id = $(this).data('id');
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
          DB.deleteItem(id);
          render();
          OrderController.loadSelects();
          Swal.fire("Deleted!", "Item has been deleted.", "success");
        }
      });
    });
  }

  function init() { bindEvents(); render(); }

  return { init, render };
})();
