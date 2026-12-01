/* ASHWEL · Catálogo — /products/js/catalog.js */
(function () {
  'use strict';

  // IMPORTANTE: sustituir por el número real de WhatsApp con código de país,
  // solo números. Ejemplo de formato: 58412XXXXXXX (sin +, espacios ni guiones).
  var WHATSAPP_NUMBER = '584142178738';
  var PLACEHOLDER_NUMBER = '+58 0414-217-8738';

  function openWhatsApp(message) {
    if (WHATSAPP_NUMBER === PLACEHOLDER_NUMBER) {
      alert('Antes de publicar, debe sustituirse el número provisional por el WhatsApp real de ASHWEL en /products/js/catalog.js');
      return;
    }
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
  }

  // Botones de pedido: data-order="Producto" o data-message="Mensaje completo"
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-order], [data-message]');
    if (!btn) return;
    e.preventDefault();
    var msg = btn.dataset.message ||
      'Hola ASHWEL, quiero hacer un pedido o consultar disponibilidad de: ' + btn.dataset.order + '.';
    openWhatsApp(msg);
  });

  // Menú móvil
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    function setMenu(open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? '✕' : '☰';
    }
    toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // Foto pendiente: si una imagen no existe, muestra qué archivo falta
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (img.tagName !== 'IMG' || !img.parentElement.classList.contains('product-image')) return;
    var src = img.getAttribute('src');
    img.parentElement.textContent = 'Agregar foto: ' + src;
  }, true);

  // Año del pie de página
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
