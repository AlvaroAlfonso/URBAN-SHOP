# Urban & Shop

Tienda en línea de moda urbana sostenible: catálogo, búsqueda, detalle de producto, carrito y pago simulado. Proyecto académico para las materias de Diseño UX, Arquitectura de Software y Diseño Web.

**[Ver la tienda](https://proyect-urbanshop.netlify.app/)**

![Página de inicio de Urban & Shop](docs/inicio.webp)

## Qué se puede hacer

- Buscar productos y consultar su detalle, con selección de talla.
- Armar un carrito que se conserva al cerrar el navegador.
- Completar una compra simulada. No cobra ni pide datos de pago.
- Cambiar el tamaño del texto y activar el alto contraste.
- Navegar desde el celular, con un menú adaptado.

![Detalle de un producto](docs/producto.webp)

## Tecnologías

HTML, CSS y JavaScript sin frameworks. El catálogo se carga desde `products.json`, el carrito se guarda en `localStorage` y un *service worker* almacena las páginas para abrirlas sin conexión.

```
index.html      Página de inicio
pages/          Tienda, detalle, blog, contacto y demás páginas
js/             Un archivo por función: carrito, búsqueda, accesibilidad…
css/            Estilos de cada página
products.json   Catálogo
sw.js           Service worker
```

## Ejecutar en local

```bash
python -m http.server 5500
```

Abre `http://localhost:5500`.

## Equipo

Proyecto de tres personas: [AlvaroAlfonso](https://github.com/AlvaroAlfonso), [Angaru2809](https://github.com/Angaru2809) y PaulinaGomez-Xm.

## Limitaciones

- El pago es simulado: una pasarela real necesita un servidor propio.
- La suscripción del formulario de contacto usa una API que no está publicada.
