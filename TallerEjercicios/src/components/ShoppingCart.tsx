import React, { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

function ShoppingCart() {
  const products: Product[] = [
    { id: 1, name: "Mouse", price: 50 },
    { id: 2, name: "Teclado", price: 200 },
    { id: 3, name: "Audífonos", price: 100 },
  ];

  const [cart, setCart] = useState<Product[]>([]);


  const addToCart = (product: Product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-[50vh] bg-black flex flex-col items-center p-12 mx-12 rounded-2xl m-10">
      <h1 className="text-4xl font-bold text-white mb-10">🛒 Carrito de Compras</h1>

      {/* Productos */}
      <div className="grid gap-8 w-full max-w-[900px] grid-cols-[repeat(auto-fit,_minmax(250px,_1fr))] mb-12">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md p-5 text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h2>
            <p className="text-gray-600 text-base mb-4">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="bg-black text-white px-5 py-2 rounded-md font-bold hover:bg-gray-700 transition-colors cursor-pointer"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      {/* Carrito */}
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-[500px]">
        {cart.length === 0 ? (
          <p className="text-gray-500 text-center text-2xl">Tu carrito está vacío 🛍️</p>
        ) : (
          <ul className="list-none p-0 mb-5">
            {cart.map((item, index) => (
              <li
                key={index}
                className="flex justify-between border-b border-gray-200 py-2 text-gray-700 text-base"
              >
                <span>{item.name}</span>
                <span>${item.price}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="text-right text-lg font-bold text-gray-800">
          Total: <span className="text-green-600">${total}</span>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
