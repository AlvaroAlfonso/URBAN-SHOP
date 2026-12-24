document.addEventListener('DOMContentLoaded', function () {
    // Obtener el ID del producto desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    // Llamar a la función para cargar el archivo JSON
    fetch('../products.json')
        .then(response => response.json())
        .then(data => {
            const producto = getProductoById(data.productos, productId);
            
            if (producto) {
                // Cargar los datos del producto en la página
                document.getElementById('nombre-producto').textContent = producto.nombre;
                document.getElementById('precio-producto').textContent = `$${producto.precio.toLocaleString()}`;
                document.getElementById('imagen-producto').src = producto.imagen;
                document.getElementById('descripcion-producto').textContent = producto.descripcion;

                // Cargar detalles adicionales
                document.getElementById('actividad').textContent = producto.actividad;
                document.getElementById('material').textContent = producto.material;
                document.getElementById('color').textContent = producto.color;
                document.getElementById('origen').textContent = producto.origen;

                // Actualizar los breadcrumbs con el nombre del producto
                actualizarBreadcrumbs(producto.nombre);

                // Botón de "Compra rápida"
                document.getElementById('btn-compra-rapida').addEventListener('click', function () {
                    simularPago([{ nombre: producto.nombre, precio: producto.precio, cantidad: 1 }]);
                });

                // Agregar al carrito
                document.getElementById('btn-agregar-carrito').addEventListener('click', function () {
                    const talla = document.getElementById('talla').value || null;
                    agregarAlCarrito(producto.nombre, producto.precio, producto.imagen, null, talla);
                });

            } else {
                console.error("Producto no encontrado");
            }
        })
        .catch(error => {
            console.error("Error al cargar el archivo JSON:", error);
        });
});

// Función para obtener un producto por ID
function getProductoById(productos, id) {
    return productos.find(producto => producto.id == id);
}

// Función para actualizar los breadcrumbs con el nombre del producto
function actualizarBreadcrumbs(nombreProducto) {
    // Asumiendo que tenemos una estructura de breadcrumbs en el HTML
    const breadcrumbsContainer = document.querySelector('.breadcrumbs .container');

    // Actualizar los breadcrumbs con el nombre del producto
    const breadcrumbsHTML = `
        <a href="/index.html">Inicio</a> &gt;
        <a href="/pages/tienda.html">Última Moda</a> &gt;
        <span>${nombreProducto}</span>
    `;

    breadcrumbsContainer.innerHTML = breadcrumbsHTML; // Reemplazar el contenido de los breadcrumbs
}
