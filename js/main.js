$(document).ready(function () {
  $('#loginForm').submit(function (e) {
    e.preventDefault();
    const u = $('#username').val().trim();
    const p = $('#password').val().trim();
    if (u === 'admin' && p === '1234') {
      $('#loginView').addClass('d-none');
      $('#appView').removeClass('d-none');
      CustomerController.init();
      ItemController.init();
      OrderController.init();
    } else Swal.fire('Error', 'Invalid credentials', 'error');
  });

  $('#logoutBtn').click(() => location.reload());

  $('.nav-link-app').click(function () {
    $('.nav-link-app').removeClass('active');
    $(this).addClass('active');
    $('.app-section').addClass('d-none');
    $('#' + $(this).data('target')).removeClass('d-none');
    CustomerController.render();
    ItemController.render();
    OrderController.renderOrders();
  });
});
