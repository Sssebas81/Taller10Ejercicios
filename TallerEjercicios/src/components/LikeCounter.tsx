import { useState } from "react";

function LikeCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-black p-4 rounded-xl m-12 text-center shadow-md">
      <button
        onClick={() => setCount(count + 1)}
        className="text-white text-3xl font-bold cursor-pointer"
      >
        👍{count}
      </button>
    </div>
  );
}

export default LikeCounter;
