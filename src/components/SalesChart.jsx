import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Nov", sales: 400 },
  { name: "Dev", sales: 800 },
  { name: "Jan", sales: 600 },
  { name: "Feb", sales: 1200 },
  { name: "Mar", sales: 900 },
  { name: "Apr", sales: 1400 },
];

const SalesChart = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <LineChart data={data}>
          
          {/* Grid */}
          <CartesianGrid strokeDasharray="3 3" />

          {/* X Axis */}
          <XAxis dataKey="name" />

          {/* Y Axis */}
          <YAxis />

          {/* Tooltip on hover */}
          <Tooltip />

          {/* Line */}
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ r: 4 }}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;