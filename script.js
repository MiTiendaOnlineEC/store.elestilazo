/* ============================
   SCRIPT.JS - MiTienda Profesional
   Funcionalidades: Carrito + Formulario
============================ */

/* ----- Referencias a elementos del DOM ----- */
const btnCarrito = document.getElementById('btnCarrito');
const modalCarrito = document.getElementById('modalCarrito');
const btnCerrarCarrito = document.getElementById('btnCerrarCarrito');
const listaCarrito = document.getElementById('listaCarrito');
const contadorCarrito = document.getElementById('contadorCarrito');
const totalCarrito = document.getElementById('totalCarrito');

const formContacto = document.getElementById('contactoForm');

/* ----- Estado inicial: cargar carrito desde localStorage ----- */
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

/* ----- Función para guardar carrito en localStorage ----- */
function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

/* ----- Actualiza el contador de ítems en el carrito (sumando cantidades) ----- */
function actualizarContador() {
  const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  contadorCarrito.textContent = totalCantidad;
}

/* ----- Calcula y muestra el total acumulado en el carrito ----- */
function actualizarTotal() {
  const total = carrito.reduce((acc, item) => {
    const precioNum = parseFloat(item.precio.replace('$', '').trim());
    return acc + precioNum * item.cantidad;
  }, 0);
  totalCarrito.textContent = `Total: $${total.toFixed(2)}`;
}

/* ----- Renderiza la lista de productos en el modal carrito ----- */
function mostrarCarrito() {
  listaCarrito.innerHTML = '';

  if (carrito.length === 0) {
    listaCarrito.innerHTML = '<p>Tu carrito está vacío.</p>';
    totalCarrito.textContent = 'Total: $0.00';
    return;
  }

  carrito.forEach((producto, index) => {
    const div = document.createElement('div');
    div.classList.add('item-carrito');

    div.innerHTML = `
      <span>${producto.nombre} - ${producto.precio}</span>
      <div class="cantidad-control">
        <button class="btn-restar" data-index="${index}" aria-label="Restar cantidad de ${producto.nombre}">-</button>
        <span aria-live="polite" aria-atomic="true">${producto.cantidad}</span>
        <button class="btn-sumar" data-index="${index}" aria-label="Sumar cantidad de ${producto.nombre}">+</button>
        <button class="btn-eliminar" data-index="${index}" aria-label="Eliminar ${producto.nombre}" style="background-color:#e74c3c; margin-left:10px;">Eliminar</button>
      </div>
    `;

    listaCarrito.appendChild(div);
  });

  // Eventos para sumar cantidad
  listaCarrito.querySelectorAll('.btn-sumar').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      carrito[idx].cantidad++;
      guardarCarrito();
      actualizarContador();
      actualizarTotal();
      mostrarCarrito();
    });
  });

  // Eventos para restar cantidad
  listaCarrito.querySelectorAll('.btn-restar').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      if (carrito[idx].cantidad > 1) {
        carrito[idx].cantidad--;
      } else {
        carrito.splice(idx, 1);
      }
      guardarCarrito();
      actualizarContador();
      actualizarTotal();
      mostrarCarrito();
    });
  });

  // Eventos para eliminar producto
  listaCarrito.querySelectorAll('.btn-eliminar').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      carrito.splice(idx, 1);
      guardarCarrito();
      actualizarContador();
      actualizarTotal();
      mostrarCarrito();
    });
  });

  actualizarTotal();
}

/* ----- Abrir y cerrar modal del carrito ----- */
btnCarrito.addEventListener('click', () => {
  modalCarrito.classList.remove('hidden');
  mostrarCarrito();
});

btnCerrarCarrito.addEventListener('click', () => {
  modalCarrito.classList.add('hidden');
});

/* ----- Agregar producto al carrito desde botones "Comprar" ----- */
document.querySelectorAll('.btn-comprar').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.producto-card');
    const nombre = card.querySelector('.producto-nombre').textContent.trim();
    const precio = card.querySelector('.producto-precio').textContent.trim();

    // Si el producto ya está en el carrito, sumamos cantidad
    const productoExistente = carrito.find(p => p.nombre === nombre);
    if (productoExistente) {
      productoExistente.cantidad++;
    } else {
      carrito.push({ nombre, precio, cantidad: 1 });
    }

    guardarCarrito();
    actualizarContador();

    // Mensaje profesional, puede ser con librería Toast si quieres (aquí simple alert)
    alert(`¡Has agregado "${nombre}" al carrito!`);
  });
});

/* ----- Validación y envío básico del formulario de contacto ----- */
if(formContacto) {
  formContacto.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = formContacto.nombre.value.trim();
    const email = formContacto.email.value.trim();
    const mensaje = formContacto.mensaje.value.trim();

    if (!nombre || !email || !mensaje) {
      alert('Por favor, completa todos los campos antes de enviar.');
      return;
    }

    // Aquí podrías agregar código para enviar el formulario a un servidor o API

    alert(`Gracias por contactarnos, ${nombre}. Te responderemos pronto.`);

    formContacto.reset();
  });
}

/* ----- Inicializar contador y total al cargar la página ----- */
actualizarContador();
actualizarTotal();
