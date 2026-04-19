const ResumenCompra = ({ total, onContinuar, onCompletar }) => {
  return (
    <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-xl">
        <span className="text-slate-600">Total a pagar: </span>
        <span className="text-3xl font-black text-indigo-800 ml-2">
          ${total.toFixed(2)}
        </span>
      </div>
      <div className="flex gap-4">
        <button
          onClick={onContinuar}
          className="px-6 py-3 rounded-xl font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
        >
          🔙 Continuar comprando
        </button>
        <button
          onClick={onCompletar}
          className="px-6 py-3 rounded-xl font-bold bg-green-500 text-white hover:bg-green-600 shadow-md hover:shadow-lg transition-all"
        >
          ✅ Completar compra
        </button>
      </div>
    </div>
  );
};

export default ResumenCompra;
