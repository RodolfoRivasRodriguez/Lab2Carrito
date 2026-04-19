import React from "react";
import { Link } from "react-router-dom";
import Carrito from "../components/Carrito";
import Categorias from "../components/Categorias";
import Productos from "../components/Productos";

const HomePage = ({
  categorias,
  categoriaSeleccionada,
  onSelectCategoria,
  productos,
  onAddToCart,
}) => {
  return (
    <>
      <section className="hero-enter text-center mb-10">
        <h2 className="text-4xl font-extrabold text-indigo-900 mb-4 drop-shadow-sm">
          ¡Descubre nuestros productos!
        </h2>
        <p className="text-xl text-slate-600 font-medium">
          Explora diferentes categorías y encuentra lo que buscas.
        </p>
      </section>

      <section id="catalogo" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="text-2xl font-bold text-slate-800">Catalogo</h3>
          <Link
            to="/admin"
            className="px-5 py-2 rounded-xl font-bold bg-white text-indigo-700 border border-indigo-200 hover:bg-indigo-50 shadow-sm"
          >
            ⚙️ Administrar productos
          </Link>
        </div>
        <Categorias
          categorias={categorias}
          categoriaSeleccionada={categoriaSeleccionada}
          onSelectCategoria={onSelectCategoria}
        />

        <Productos productos={productos} onAddToCart={onAddToCart} />
      </section>

      <div className="mt-16 pt-8 border-t-2 border-slate-200/60">
        <Carrito />
      </div>
    </>
  );
};

export default HomePage;
