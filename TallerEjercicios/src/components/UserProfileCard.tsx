import React, { useState } from "react";

function UserProfileCard() {
  const [isFollowing, setIsFollowing] = useState(false);

  const toggleFollow = () => {
    setIsFollowing((value) => !value);
  };

  return (
    <div className="bg-black rounded-xl shadow-lg p-6 w-[300px] text-center mx-auto mt-12">
      {/* Avatar */}
      <img
        src="https://hips.hearstapps.com/hmg-prod/images/kendrick-lamar-at-the-67th-grammy-awards-held-at-the-crypto-news-photo-1738959019.pjpeg?crop=1.00xw:0.667xh;0,0.0715xh&resize=640:*"
        alt="Avatar"
        className="w-24 h-24 mx-auto rounded-full mb-4"
      />

      {/* Nombre */}
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-1">
        Juan Sebastian Ortiz
      </h2>

      {/* Usuario */}
      <p className="text-gray-500 dark:text-gray-400 mb-4">@sebasor18</p>

      {/* Botón seguir */}
      <button
        onClick={toggleFollow}
        className={`px-6 py-2 rounded-full font-semibold transition-colors ${
          isFollowing
            ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {isFollowing ? "Siguiendo" : "Seguir"}
      </button>
    </div>
  );
}

export default UserProfileCard;
