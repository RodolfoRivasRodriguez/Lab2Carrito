import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const AdminPage = ({ categorias, productos, onAdd, onUpdate, onDelete }) => {
  const defaultCategoriaId = categorias[0]?.id ?? "";
  const emptyForm = useMemo(
    () => ({
      nombre: "",
      descripcion: "",
      precio: "",
      imagen: "",
      categoriaId: defaultCategoriaId,
    }),
    [defaultCategoriaId],
  );

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    setForm(emptyForm);
    setEditId(null);
  }, [emptyForm]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditClick = (producto) => {
    setEditId(producto.id);
    setForm({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio.toString(),
      imagen: producto.imagen,
      categoriaId: producto.categoriaId,
    });
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setForm(emptyForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.nombre || !form.descripcion || !form.precio || !form.imagen) {
      alert("Completa todos los campos antes de guardar.");
      return;
    }

    const precio = Number.parseFloat(form.precio);
    if (Number.isNaN(precio) || precio <= 0) {
      alert("Ingresa un precio valido.");
      return;
    }

    const categoriaId = Number(form.categoriaId);
    if (!categoriaId) {
      alert("Selecciona una categoria.");
      return;
    }

    const payload = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio,
      imagen: form.imagen.trim(),
      categoriaId,
    };

    if (editId) {
      onUpdate({ ...payload, id: editId });
      handleCancelEdit();
      return;
    }

    onAdd(payload);
    setForm(emptyForm);
  };

  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-indigo-900">
              Administrar productos
            </h2>
            <p className="text-slate-500">
              Agrega, edita o elimina productos del catalogo.
            </p>
          </div>
          <Link
            to="/"
            className="px-4 py-2 rounded-full font-bold bg-slate-100 hover:bg-slate-200"
          >
            ← Volver a la tienda
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-slate-100 rounded-2xl p-4 bg-white shadow-sm">
          <h3 className="font-bold text-slate-700 mb-3">Catalogo actual</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {productos.map((producto) => (
              <div
                key={producto.id}
                className="flex items-center justify-between gap-3 bg-slate-50 rounded-xl p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{producto.imagen}</span>
                  <div>
                    <p className="font-semibold text-slate-800">
                      {producto.nombre}
                    </p>
                    <p className="text-xs text-slate-500">
                      ${producto.precio.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditClick(producto)}
                    className="px-3 py-1 rounded-full text-sm font-bold bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(producto.id)}
                    className="px-3 py-1 rounded-full text-sm font-bold bg-red-100 text-red-600 hover:bg-red-200"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-slate-100 rounded-2xl p-4 bg-white shadow-sm"
        >
          <h3 className="font-bold text-slate-700 mb-3">
            {editId ? "Editar producto" : "Nuevo producto"}
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-500">
                Nombre
              </label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
                placeholder="Nombre del producto"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">
                Descripcion
              </label>
              <textarea
                name="descripcion"
                value={form.descripcion}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
                rows="3"
                placeholder="Descripcion corta"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500">
                  Precio
                </label>
                <input
                  name="precio"
                  value={form.precio}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500">
                  Emoji
                </label>
                <input
                  name="imagen"
                  value={form.imagen}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2"
                  placeholder="🎁"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {["🎁", "🧸", "🎮", "🧠", "🎨", "🚗", "🎲", "📚"].map(
                    (emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, imagen: emoji }))
                        }
                        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-lg"
                        aria-label={`Elegir emoji ${emoji}`}
                      >
                        {emoji}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">
                Categoria
              </label>
              <select
                name="categoriaId"
                value={form.categoriaId}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-3 py-2"
              >
                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700"
            >
              {editId ? "Guardar cambios" : "Agregar producto"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-5 py-2 rounded-xl font-bold bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
};

export default AdminPage;
