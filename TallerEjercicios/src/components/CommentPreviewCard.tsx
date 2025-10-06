import React, { useState } from 'react';

function CommentPreviewCard() {
  const [texto, setTexto] = useState('');

  return (
    <div className="bg-black text-white border-2 border-black rounded-xl max-w-md mx-auto mt-12 p-5 text-center font-sans shadow-md">
      <input
        type="text"
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Escribe algo..."
        className="text-base p-2.5 rounded-md border border-gray-700 w-[90%] outline-none mb-5 bg-white text-black"
      />
      <p>Texto ingresado: {texto}</p>
    </div>
  );
}

export default CommentPreviewCard;
