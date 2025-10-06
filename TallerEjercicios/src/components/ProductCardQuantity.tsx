import React, { useState } from "react";

function ProductCardQuantity() {
  const [Quantity, setQuantity] = useState(1); 

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : prev));

 return (
    <div className="bg-black rounded-xl shadow-lg p-6 w-[300px] text-center mx-auto mt-12">
      {/* Imagen del producto */}
      <img
        src="https://exitocol.vtexassets.com/arquivos/ids/25633977/CONTROL-PS5-DUALSENSE-PLAYSTATION-3005753-3002189_a.jpg?v=638684059517300000"
        alt="Producto"
        className="w-32 h-32 mx-auto mb-4 rounded-lg"
      />

      {/* Nombre del producto */}
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Control PS5</h2>

      {/* Precio */}
      <p className="text-gray-600 dark:text-gray-300 mb-4">$100</p>

      {/* Contador de cantidad */}
      <div className="flex justify-center items-center gap-4 mb-4">
        <button
          onClick={decreaseQuantity}
          className="bg-red-500 text-white px-4 py-2 rounded-md font-bold hover:bg-red-600 transition-colors"
        >
          -
        </button>
        <span className="text-lg font-semibold text-white">{Quantity}</span>
        <button
          onClick={increaseQuantity}
          className="bg-green-500 text-white px-4 py-2 rounded-md font-bold hover:bg-green-600 transition-colors"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default ProductCardQuantity;
