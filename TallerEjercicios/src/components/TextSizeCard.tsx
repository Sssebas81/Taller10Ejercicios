import React, { useState } from "react";

function TextSizeCard() {
  const [fontSize, setFontSize] = useState(16); // tamaño inicial en px

  const increaseFont = () => setFontSize((prev) => prev + 2);
  const decreaseFont = () => setFontSize((prev) => (prev > 8 ? prev - 2 : prev));

  return (
    <div className="bg-black rounded-xl shadow-lg p-6 w-[300px] text-center mx-auto mt-12">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Control de Tamaño de Texto</h2>
      
      <p
        style={{ fontSize: `${fontSize}px` }}
        className="text-gray-700 dark:text-gray-300 mb-6 transition-all"
      >
        Este es un texto dinámico. Ajusta su tamaño con los botones.
      </p>

      <div className="flex justify-center gap-4">
        <button
          onClick={decreaseFont}
          className="bg-red-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-600 transition-colors"
        >
          A-
        </button>

        <button
          onClick={increaseFont}
          className="bg-green-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-600 transition-colors"
        >
          A+
        </button>
      </div>
    </div>
  );
}

export default TextSizeCard;
