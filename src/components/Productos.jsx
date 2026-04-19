import React from "react";
import ProductoCard from "./ProductoCard";

const Productos = ({ productos, onAddToCart }) => {
  if (productos.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-slate-500 text-lg">
          No hay productos disponibles en esta categoría.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
      {productos.map((prod) => (
        <ProductoCard key={prod.id} producto={prod} onAdd={onAddToCart} />
      ))}
    </div>
  );
};

export default Productos;
