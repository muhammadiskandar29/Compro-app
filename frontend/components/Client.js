import React from "react";

export default function Client({ id, name, location }) {
  return (
    <tr className="border-b">
      <td className="p-2 text-xs font-bold">{name}</td>
      <td className="p-2 text-xs font-bold">{location}</td>
    </tr>
  );
}
