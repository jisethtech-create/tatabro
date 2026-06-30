/*
  ARCHIVO: main.js
  DESCRIPCIÓN: Interactividad de la página Tatabro
  AUTORA: [tu nombre]

  CONTENIDO:
  1. Menú hamburguesa (mobile)
  2. Navbar que cambia al hacer scroll
  3. Animaciones al hacer scroll
  4. Filtro de productos
  5. Formulario de contacto
*/

/* ============================================
   1. MENÚ HAMBURGUESA
   Cuando el usuario hace clic en las 3 rayitas
   el menú se abre y se cierra
   ============================================ */

// Buscamos los elementos en el HTML por su clase
const navToggle = document.querySelector('.nav-toggle');
const navMenu   = document.querySelector('.nav-menu');

// Escuchamos el clic en el botón hamburguesa
navToggle.addEventListener('click', () => {

  // .toggle() agrega la clase si no está, la quita si ya está
  navMenu.classList.toggle('open');
  navToggle.classList.toggle('open');
});

// Cuando el usuario hace clic en un enlace del menú
// cerramos el menú automáticamente
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

/* ============================================
   2. NAVBAR QUE CAMBIA AL HACER SCROLL
   Cuando el usuario baja la página el navbar
   se vuelve más oscuro y compacto
   ============================================ */
const navbar = document.querySelector('#navbar');

window.addEventListener('scroll', () => {

  // scrollY es cuántos pixels bajó el usuario
  if (window.scrollY > 50) {
    navbar.style.padding        = '0.5rem 3rem';
    navbar.style.boxShadow      = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    navbar.style.padding        = '1rem 3rem';
    navbar.style.boxShadow      = '';
  }
});

/* ============================================
   3. ANIMACIONES AL HACER SCROLL
   Los elementos aparecen suavemente cuando
   el usuario llega a ellos al bajar la página
   ============================================ */

// Seleccionamos todos los elementos que queremos animar
const elementosAnimados = document.querySelectorAll(
  '.product-card, .process-step, .stat, .client-card, .featured-client'
);

// IntersectionObserver vigila si un elemento
// es visible en pantalla o no
const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {
    // Si el elemento es visible en pantalla
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Dejamos de observarlo para no repetir la animación
      observer.unobserve(entry.target);
    }
  });

}, {
  // El elemento se activa cuando el 10% es visible
  threshold: 0.1
});

// Le decimos al observer que vigile cada elemento
elementosAnimados.forEach(el => observer.observe(el));

/* ============================================
   4. FILTRO DE PRODUCTOS
   Los botones de filtro muestran y ocultan
   las tarjetas según su categoría
   ============================================ */
const filterBtns  = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {

    // Quitamos la clase active de todos los botones
    filterBtns.forEach(b => b.classList.remove('active'));

    // Se la ponemos solo al que se hizo clic
    btn.classList.add('active');

    // Leemos qué filtro eligió el usuario
    const filtro = btn.dataset.filter;

    productCards.forEach(card => {
      // Si el filtro es "all" mostramos todo
      // Si no, mostramos solo los que coinciden
      if (filtro === 'all' || card.dataset.category === filtro) {
        card.style.display = 'block';
        // Pequeño delay para que la animación se vea bien
        setTimeout(() => card.style.opacity = '1', 10);
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.style.display = 'none', 300);
      }
    });
  });
});

/* ============================================
   5. FORMULARIO DE CONTACTO
   Valida los campos y muestra un mensaje
   de confirmación al enviar
   ============================================ */
const formulario = document.querySelector('#contactForm');

formulario.addEventListener('submit', (event) => {

  // Evitamos que la página se recargue al enviar
  event.preventDefault();

  // Leemos los valores de cada campo
  const nombre   = document.querySelector('#name').value.trim();
  const email    = document.querySelector('#email').value.trim();
  const mensaje  = document.querySelector('#message').value.trim();
  const producto = document.querySelector('#product').value;

  // Validación básica
  if (!nombre || !email || !mensaje || !producto) {
    mostrarMensaje('Por favor completa todos los campos obligatorios.', 'error');
    return;
  }

  // Si todo está bien mostramos mensaje de éxito
  mostrarMensaje(
    `¡Gracias ${nombre}! Recibimos tu solicitud. Te contactamos pronto. 🏈`,
    'exito'
  );

  // Limpiamos el formulario
  formulario.reset();
});

// Función auxiliar para mostrar mensajes
// Las funciones son bloques de código reutilizables
function mostrarMensaje(texto, tipo) {

  // Buscamos si ya existe un mensaje anterior y lo eliminamos
  const mensajeAnterior = document.querySelector('.form-mensaje');
  if (mensajeAnterior) mensajeAnterior.remove();

  // Creamos un nuevo elemento div para el mensaje
  const div = document.createElement('div');
  div.className = `form-mensaje form-mensaje--${tipo}`;
  div.textContent = texto;

  // Lo insertamos después del formulario
  formulario.insertAdjacentElement('afterend', div);

  // Lo eliminamos automáticamente después de 5 segundos
  setTimeout(() => div.remove(), 5000);
}