import { useState, useEffect } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-[#00ffcc] border-2 border-[#00ffcc] rounded-xl p-5 text-center font-mono text-2xl shadow-[0_0_10px_#00ffcc] w-[250px] mt-12">
      <span>⏱ {time}</span>
    </div>
  );
}

export default DigitalClock;
