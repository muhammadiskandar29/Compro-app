import React from "react";

export default function Clients({ id, name, cover }) {
  return (
    <div className="flex bg-white justify-center items-center border-4 place-content-center border-yellow-300 rounded-2xl p-1 mt-2 text-center font-semibold text-white md:m-2">
      <img
        className="object-cover max-h-44 max-w-44"
        src={"https://api.hugearns.com/v1/file/" + cover}
        alt=""
      />
    </div>
  );
}
