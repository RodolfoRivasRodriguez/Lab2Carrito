# Carrito de Compras con React - Parcial #2

Proyecto desarrollado para el ejercicio de UNICAES: Gestion de categorias y productos con carrito de compras, usando React con estado local y persistencia en localStorage.

## Tecnologias

- React
- useState, useEffect, useContext
- Tailwind CSS
- Vite

## Restricciones cumplidas

- No usa base de datos
- Datos precargados en arrays de frontend
- Persistencia del carrito con localStorage
- Estado global del carrito con Context API

## Estructura del proyecto

src/

- components/
  - Categorias.jsx
  - Productos.jsx
  - ProductoCard.jsx
  - Carrito.jsx
  - CarritoItem.jsx
  - ResumenCompra.jsx
- context/
  - CarritoContext.jsx
- hooks/
  - useCarrito.js
- data/
  - productosData.js
- App.jsx
- App.css
- main.jsx

## Funcionalidades implementadas

- Listado de categorias
- Filtro de productos por categoria
- Visualizacion de producto con nombre, descripcion, precio e imagen (emoji)
- Agregar al carrito acumulando cantidad si el producto ya existe
- Modificar cantidades (+ y -)
- Eliminar productos del carrito
- Calculo de subtotal por linea y total general
- Boton "Continuar comprando"
- Boton "Completar compra" con alert de resumen
- Persistencia del carrito al recargar

## Como ejecutar

1. Instalar dependencias:

   npm install

2. Levantar servidor de desarrollo:

   npm run dev

3. Generar build de produccion:

   npm run build

## Evidencias sugeridas para entrega

- Vista de categorias y productos
- Producto agregado al carrito
- Cambio de cantidad y eliminacion de item
- Alerta de completar compra con total
