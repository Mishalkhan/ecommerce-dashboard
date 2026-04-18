import React from "react";

const statuses = ["Pending", "Delivered", "Shipped", "Cancelled"];

const Badge = ({ status, onChange }) => {
  let color = "";

  if (status === "Pending") color = "bg-yellow-100 text-yellow-600";
  else if (status === "Delivered") color = "bg-green-100 text-green-600";
  else if (status === "Shipped") color = "bg-blue-100 text-blue-600";
  else if (status === "Cancelled") color = "bg-red-100 text-red-600";

  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value)}
      className={`px-2 py-1 text-xs rounded-full ${color}`}
    >
      {statuses.map((s) => (
        <option key={s}>{s}</option>
      ))}
    </select>
  );
};

export default Badge;