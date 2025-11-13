import React from "react";

const Cart = ({ cart, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Tu carrito</h2>

      {cart.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <ul className="space-y-3">
          {cart.map((item, index) => (
            <li
              key={index}
              className="border p-3 rounded bg-white shadow flex justify-between items-center"
            >
              <div>
                <span className="block font-semibold">{item.title}</span>
                <span className="text-gray-600">${item.price}</span>
              </div>
            <button
                onClick={() => removeFromCart(index)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 font-bold text-lg">Total: ${total.toFixed(2)}</p>
    </div>
  );
}

export default Cart;