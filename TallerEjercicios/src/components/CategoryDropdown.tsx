import React, { useState } from "react";

function CategoryDropdown() {
  const categories = ["Tecnología", "Moda", "Deportes", "Hogar", "Libros"];
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <div className="w-[300px] mx-auto mt-12">
      <label className="block mb-2 text-black font-semibold">
        Selecciona una categoría:
      </label>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full p-2.5 border border-gray-300 rounded-md bg-black text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        <option value="" disabled>
          Elige una categoría
        </option>
        {categories.map((category, index) => (
          <option key={index} value={category}>
            {category}
          </option>
        ))}
      </select>

      {selectedCategory && (
        <p className="mt-4 text-black">
          Has seleccionado: <span className="font-semibold">{selectedCategory}</span>
        </p>
      )}
    </div>
  );
}

export default CategoryDropdown;
