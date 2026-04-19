const CarritoItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  const subtotal = item.precio * item.cantidad;

  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
      <td className="p-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{item.imagen}</span>
          <div>
            <p className="font-semibold text-slate-800">{item.nombre}</p>
            <p className="text-xs text-slate-500">{item.descripcion}</p>
          </div>
        </div>
      </td>
      <td className="p-4 text-center text-slate-700">
        ${item.precio.toFixed(2)}
      </td>
      <td className="p-4">
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={onDecrease}
            className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300 font-bold"
            aria-label="Disminuir cantidad"
          >
            -
          </button>
          <span className="w-8 text-center font-bold text-indigo-700">
            {item.cantidad}
          </span>
          <button
            onClick={onIncrease}
            className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300 font-bold"
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>
      </td>
      <td className="p-4 text-right font-black text-indigo-800">
        ${subtotal.toFixed(2)}
      </td>
      <td className="p-4 text-center">
        <button
          onClick={onRemove}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
          title="Eliminar producto"
          aria-label="Eliminar producto"
        >
          🗑️
        </button>
      </td>
    </tr>
  );
};

export default CarritoItem;
