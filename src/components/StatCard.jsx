import React from "react";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between hover:shadow-md hover:scale-[1.02] transition cursor-pointer">
      
      {/* Left Side */}
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h2 className="text-2xl font-bold">{value}</h2>
      </div>

      {/* Right Side Icon */}
      <div className={`text-3xl ${color}`}>
        {icon}
      </div>

    </div>
  );
};

export default StatCard;