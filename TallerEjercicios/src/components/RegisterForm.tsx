import React, { useState } from "react";

function RegisterForm() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");

  return (
    <div className="bg-black text-white p-5 rounded-xl w-[320px] text-center mt-12 font-sans shadow-[0_0_10px_rgba(255,255,255,0.2)] mx-auto">
      <h2 className="mb-4 text-white text-lg font-semibold">Formulario de Registro</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="w-[90%] p-2.5 mb-3 rounded-md border border-gray-700 bg-[#ffffff] text-black text-base outline-none"
      />

      <input
        type="email"
        placeholder="Correo electrónico"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
        className="w-[90%] p-2.5 mb-5 rounded-md border border-gray-700 bg-[#ffffff] text-black text-base outline-none"
      />

      <div className="bg-[#111] rounded-lg p-4 text-left">
        <p><strong>Nombre ingresado:</strong> {nombre}</p>
        <p><strong>Correo ingresado:</strong> {correo}</p>
      </div>
    </div>
  );
}

export default RegisterForm;
