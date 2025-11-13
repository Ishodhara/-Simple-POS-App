const CustomerController = (function () {
  const $tbl = $('#tblCustomers tbody');
  const modalEl = document.getElementById('customerModal');
  const modal = new bootstrap.Modal(modalEl);

  function render() {
    const list = DB.getAllCustomers();
    $tbl.empty();
    list.forEach((c, i) => {
      $tbl.append(`
        <tr>
          <td>${i + 1}</td>
          <td>${c.name}</td>
          <td>${c.contact}</td>
          <td>${c.address}</td>
          <td>
            <button class="btn btn-sm btn-primary btn-edit" data-id="${c.id}">Edit</button>
            <button class="btn btn-sm btn-danger btn-del" data-id="${c.id}">Delete</button>
          </td>
        </tr>
      `);
    });
    $('#countCustomers').text(list.length);
  }

  function bindEvents() {
    $('#btnAddCustomer').on('click', () => {
      $('#customerForm')[0].reset();
      $('#customerId').val('');
      $('#customerModalTitle').text('Add Customer');
      modal.show();
    });

    $('#customerForm').on('submit', function (e) {
      e.preventDefault();
      const id = $('#customerId').val();
      const name = $('#customerName').val().trim();
      const contact = $('#customerContact').val().trim();
      const address = $('#customerAddress').val().trim();

      if (!name || !contact) return Swal.fire('Error', 'Name and contact are required!', 'error');

      if (id) DB.updateCustomer(id, { name, contact, address });
      else DB.addCustomer({ name, contact, address });

      render();
      OrderController.loadSelects();
      modal.hide();
      Swal.fire('Success!', id ? 'Customer updated!' : 'Customer added!', 'success');
    });

    $tbl.on('click', '.btn-edit', function () {
      const id = $(this).data('id');
      const c = DB.getCustomerById(id);
      if (!c) return;
      $('#customerModalTitle').text('Edit Customer');
      $('#customerId').val(c.id);
      $('#customerName').val(c.name);
      $('#customerContact').val(c.contact);
      $('#customerAddress').val(c.address);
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
          DB.deleteCustomer(id);
          render();
          OrderController.loadSelects();
          Swal.fire("Deleted!", "Customer has been deleted.", "success");
        }
      });
    });
  }

  function init() { bindEvents(); render(); }

  return { init, render };
})();
