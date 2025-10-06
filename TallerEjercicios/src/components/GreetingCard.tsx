import React from "react";

type GreetingCardProps = {
  name: string;
};

function GreetingCard({ name }: GreetingCardProps) {
  return (
    <div className="border-3 border-Black rounded-lg p-4 max-w-md bg-black text-center shadow-sm">
      <p className="text-lg font-semibold text-white">
        ¡Bienvenido, {name}! Nos alegra tenerte de vuelta!
      </p>
    </div>
  );
}

export default GreetingCard;
