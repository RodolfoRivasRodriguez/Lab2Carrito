import React from "react";

const Categorias = ({
  categorias,
  categoriaSeleccionada,
  onSelectCategoria,
}) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center my-6">
      <button
        onClick={() => onSelectCategoria(null)}
        className={`py-2 px-6 rounded-full font-bold text-sm transition-colors duration-200 shadow-sm ${
          categoriaSeleccionada === null
            ? "bg-indigo-600 text-white"
            : "bg-white text-indigo-600 hover:bg-slate-100 border border-indigo-200"
        }`}
      >
        🌟 Todas
      </button>
      {categorias.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelectCategoria(cat.id)}
          className={`py-2 px-6 rounded-full font-bold text-sm transition-colors duration-200 shadow-sm flex items-center gap-2 ${
            categoriaSeleccionada === cat.id
              ? "bg-indigo-600 text-white"
              : "bg-white text-indigo-600 hover:bg-slate-100 border border-indigo-200"
          }`}
        >
          <span>{cat.icono}</span> {cat.nombre}
        </button>
      ))}
    </div>
  );
};

export default Categorias;
