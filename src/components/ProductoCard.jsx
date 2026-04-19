import React from "react";

const ProductoCard = ({ producto, onAdd }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center border border-slate-100 hover:shadow-xl transition-shadow duration-300">
      <div className="text-6xl mb-4">{producto.imagen}</div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">
        {producto.nombre}
      </h3>
      <p className="text-sm text-slate-500 mb-4 flex-grow">
        {producto.descripcion}
      </p>
      <div className="text-2xl font-black text-indigo-600 mb-4">
        ${producto.precio.toFixed(2)}
      </div>
      <button
        onClick={() => onAdd(producto)}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
      >
        <span>➕</span> Agregar al carrito
      </button>
    </div>
  );
};

export default ProductoCard;
