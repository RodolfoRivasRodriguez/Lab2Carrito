import React, { useContext, useEffect, useState } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AdminPage from "./pages/AdminPage";
import { CarritoContext } from "./context/CarritoContext";
import { categorias, productos } from "./data/productosData";
import "./App.css";

function App() {
  const PRODUCTOS_STORAGE_KEY = "productos";
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [listaCategorias] = useState(categorias);
  const [catalogoProductos, setCatalogoProductos] = useState(() => {
    try {
      const saved = localStorage.getItem(PRODUCTOS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : productos;
    } catch (error) {
      console.error(
        "No se pudieron leer los productos desde localStorage",
        error,
      );
      return productos;
    }
  });
  const { addToCart, itemsCount } = useContext(CarritoContext);

  useEffect(() => {
    localStorage.setItem(
      PRODUCTOS_STORAGE_KEY,
      JSON.stringify(catalogoProductos),
    );
  }, [catalogoProductos]);

  const productosFiltrados = categoriaSeleccionada
    ? catalogoProductos.filter((p) => p.categoriaId === categoriaSeleccionada)
    : catalogoProductos;

  const handleAddProducto = (nuevoProducto) => {
    setCatalogoProductos((prev) => {
      const maxId = prev.reduce((acc, item) => Math.max(acc, item.id), 0);
      return [...prev, { ...nuevoProducto, id: maxId + 1 }];
    });
  };

  const handleUpdateProducto = (productoActualizado) => {
    setCatalogoProductos((prev) =>
      prev.map((item) =>
        item.id === productoActualizado.id ? productoActualizado : item,
      ),
    );
  };

  const handleDeleteProducto = (id) => {
    setCatalogoProductos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="app-shell min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      <div className="app-layer">
        <header className="bg-indigo-600 text-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black tracking-tight drop-shadow-sm flex items-center gap-2">
                🌟 KidsToyStore
              </h1>
              <nav className="flex items-center gap-2 text-sm font-semibold">
                <Link
                  to="/"
                  className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25"
                >
                  Tienda
                </Link>
                <Link
                  to="/admin"
                  className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25"
                >
                  Admin
                </Link>
              </nav>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-full font-bold flex items-center gap-2">
              🛒 Carrito{" "}
              <span className="bg-yellow-400 text-yellow-900 rounded-full w-6 h-6 flex items-center justify-center ml-1 text-sm">
                {itemsCount}
              </span>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 mt-8">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  categorias={listaCategorias}
                  categoriaSeleccionada={categoriaSeleccionada}
                  onSelectCategoria={setCategoriaSeleccionada}
                  productos={productosFiltrados}
                  onAddToCart={addToCart}
                />
              }
            />
            <Route
              path="/admin"
              element={
                <AdminPage
                  categorias={listaCategorias}
                  productos={catalogoProductos}
                  onAdd={handleAddProducto}
                  onUpdate={handleUpdateProducto}
                  onDelete={handleDeleteProducto}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
