// Variables globales
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let total = 0;

// Pago simulado: no llama a ninguna pasarela ni pide datos de pago.
// Una pasarela real necesita un servidor que guarde la clave privada.
function simularPago(productos, alConfirmar) {
  const totalCompra = productos.reduce((acc, p) => acc + Number(p.precio) * Number(p.cantidad), 0);
  const dialogo = document.createElement('dialog');
  dialogo.setAttribute('aria-labelledby', 'titulo-pago');
  dialogo.style.cssText = 'max-width:420px;width:calc(100% - 32px);box-sizing:border-box;margin:auto;padding:24px;border:0;border-radius:8px;background:#fff;color:#111;font-family:Inter,sans-serif;line-height:1.5;text-align:left';
  dialogo.innerHTML = `
    <h2 id="titulo-pago" style="margin:0 0 12px;font:700 22px Inter,sans-serif;color:#111">Pago simulado</h2>
    <p style="margin:0 0 12px;color:#111">Esta tienda es un proyecto académico. No se cobra nada y no pedimos datos de pago.</p>
    <p style="margin:0 0 20px;color:#111">Total: <strong data-total></strong></p>
    <div style="display:flex;flex-wrap:wrap;gap:10px">
      <button type="button" data-confirmar style="padding:12px 18px;border:0;border-radius:4px;background:#096C91;color:#fff;font:700 16px Inter,sans-serif;cursor:pointer">Simular compra</button>
      <button type="button" data-cancelar style="padding:12px 18px;border:1px solid #555;border-radius:4px;background:#fff;color:#111;font:16px Inter,sans-serif;cursor:pointer">Volver</button>
    </div>`;
  dialogo.querySelector('[data-total]').textContent = `$${totalCompra.toLocaleString('es-CO')} COP`;
  dialogo.querySelector('[data-cancelar]').addEventListener('click', () => dialogo.close());
  dialogo.querySelector('[data-confirmar]').addEventListener('click', () => {
    dialogo.close();
    if (alConfirmar) alConfirmar();
    mostrarNotificacion('Compra simulada. No se realizó ningún cobro.');
  });
  dialogo.addEventListener('close', () => dialogo.remove());
  document.body.appendChild(dialogo);
  dialogo.showModal();
}

function manejarCheckout() {
  if (carrito.length === 0) {
    mostrarNotificacion('Tu carrito está vacío');
    return;
  }
  simularPago(carrito, () => {
    carrito = [];
    guardarCarrito();
    actualizarCarrito();
    cerrarCarrito();
  });
}

// Funciones del carrito
function mostrarCarrito() {
  document.getElementById("modalCarrito").style.display = "block";
  document.querySelector(".overlay").style.display = "block";
  actualizarCarrito();
}

function cerrarCarrito() {
  document.getElementById("modalCarrito").style.display = "none";
  document.querySelector(".overlay").style.display = "none";
}

function cambiarCantidad(boton, cambio) {
  const contenedor = boton.closest('.cantidad-producto');
  const input = contenedor.querySelector('.input-cantidad');
  let valor = parseInt(input.value) + cambio;
  valor = Math.max(1, valor);
  input.value = valor;
}

function agregarAlCarrito(nombre, precio, imagen, elemento, talla = null) {
  const productoElement = elemento ? elemento.closest('.producto') : null;
  const inputCantidad = productoElement ? productoElement.querySelector('.input-cantidad') : null;
  const cantidad = inputCantidad ? parseInt(inputCantidad.value) || 1 : 1;
  
  // Buscar producto en el carrito
  const productoExistente = carrito.find(item => 
    item.nombre === nombre && 
    (!talla || item.talla === talla)
  );

  if (productoExistente) {
    productoExistente.cantidad += cantidad;
  } else {
    const nuevoProducto = {
      nombre: nombre,
      precio: precio,
      imagen: imagen,
      cantidad: cantidad
    };
    
    if (talla) {
      nuevoProducto.talla = talla;
    }
    
    carrito.push(nuevoProducto);
  }

  guardarCarrito();
  actualizarCarrito();
  mostrarNotificacion(`${cantidad} ${nombre}${talla ? ` (Talla: ${talla})` : ''} agregado(s) al carrito`);
}

function actualizarCarrito() {
  const carritoItems = document.getElementById("carrito-items");
  carritoItems.innerHTML = "";
  
  if (carrito.length === 0) {
    carritoItems.innerHTML = "<p>Tu carrito está vacío</p>";
  } else {
    carrito.forEach((producto, index) => {
      const productoCarrito = document.createElement("div");
      productoCarrito.className = "item-carrito";
      productoCarrito.innerHTML = `
        <div class="info-producto">
          <img src="${producto.imagen}" alt="${producto.nombre}" width="50">
          <div>
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio.toLocaleString()}</p>
            ${producto.talla ? `<p>Talla: ${producto.talla}</p>` : ''}
          </div>
        </div>
        <div class="controles-cantidad">
          <button class="btn-menos" onclick="actualizarCantidadCarrito(${index}, ${producto.cantidad - 1})">-</button>
          <span>${producto.cantidad}</span>
          <button class="btn-mas" onclick="actualizarCantidadCarrito(${index}, ${producto.cantidad + 1})">+</button>
          <button class="btn-eliminar" onclick="eliminarProducto(${index})"><i class="fas fa-trash"></i></button>
        </div>
        <div class="subtotal">$${(producto.precio * producto.cantidad).toLocaleString()}</div>
      `;
      carritoItems.appendChild(productoCarrito);
    });
  }

  total = carrito.reduce((acc, producto) => acc + (producto.precio * producto.cantidad), 0);
  
  document.getElementById("subtotal").textContent = `$${total.toLocaleString()}`;
  document.getElementById("total").textContent = `$${total.toLocaleString()}`;
  document.getElementById("cart-count").textContent = carrito.reduce((acc, producto) => acc + producto.cantidad, 0);
}

function actualizarCantidadCarrito(index, nuevaCantidad) {
  if (nuevaCantidad < 1) {
    eliminarProducto(index);
  } else {
    carrito[index].cantidad = nuevaCantidad;
    guardarCarrito();
    actualizarCarrito();
  }
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  actualizarCarrito();
}

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function mostrarNotificacion(mensaje) {
  const notificacion = document.createElement('div');
  notificacion.className = 'notificacion';
  notificacion.textContent = mensaje;
  document.body.appendChild(notificacion);
  
  setTimeout(() => {
    notificacion.classList.add('mostrar');
  }, 10);
  
  setTimeout(() => {
    notificacion.classList.remove('mostrar');
    setTimeout(() => {
      document.body.removeChild(notificacion);
    }, 300);
  }, 3000);
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  actualizarCarrito();
  
  // Asignar evento al botón de finalizar compra
  const btnFinalizar = document.querySelector('.btn-finalizar');
  if (btnFinalizar) {
    btnFinalizar.addEventListener('click', manejarCheckout);
  }
});