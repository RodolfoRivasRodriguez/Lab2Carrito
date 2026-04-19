import React, { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import CarritoItem from "./CarritoItem";
import ResumenCompra from "./ResumenCompra";

const Carrito = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, total } =
    useContext(CarritoContext);

  const hdlCompletarCompra = () => {
    if (cart.length === 0) {
      alert("El carrito está vacío, agrega productos primero.");
      return;
    }

    let resumen = "🛒 Resumen de Compra:\n\n";
    cart.forEach((item) => {
      resumen += `${item.cantidad}x ${item.nombre} - $${(item.precio * item.cantidad).toFixed(2)}\n`;
    });
    resumen += `\n💵 Total pagado: $${total.toFixed(2)}\n\n¡Gracias por tu compra! 🎉`;

    alert(resumen);
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center border-l-8 border-yellow-400 my-6">
        <div className="text-5xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-slate-800">
          Tu carrito está vacío
        </h2>
        <p className="text-slate-500 mt-2">
          ¡Anímate a explorar nuestros productos y agrega algo genial!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 my-6 border border-slate-100">
      <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-2 border-b-2 border-indigo-100 pb-4">
        <span>🛒</span> Tu Carrito de Compras
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 rounded-t-xl overflow-hidden">
              <th className="p-4 font-semibold first:rounded-tl-lg">
                Producto
              </th>
              <th className="p-4 font-semibold text-center">Precio Unitario</th>
              <th className="p-4 font-semibold text-center">Cantidad</th>
              <th className="p-4 font-semibold text-right">Subtotal</th>
              <th className="p-4 font-semibold text-center last:rounded-tr-lg">
                Acción
              </th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <CarritoItem
                key={item.id}
                item={item}
                onIncrease={() => updateQuantity(item.id, 1)}
                onDecrease={() => updateQuantity(item.id, -1)}
                onRemove={() => removeFromCart(item.id)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <ResumenCompra
        total={total}
        onContinuar={() =>
          document
            .getElementById("catalogo")
            ?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        onCompletar={hdlCompletarCompra}
      />
    </div>
  );
};

export default Carrito;
