import React from "react";
import PageHeader from "../components/ui/PageHeader";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { data } from "../data/dummyData";

const Customers = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      
    {/* Header */}
    <PageHeader 
    title="Customers" 
    subtitle="Analyze customer retention behavior"
    />

    {/* Stats */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

    <div className="bg-blue-50 p-4 rounded-xl cursor-pointer">
        <p className="text-sm text-blue-600">Monthly</p>
        <p className="text-xl font-semibold text-blue-700">46%</p>
    </div>

    <div className="bg-purple-50 p-4 rounded-xl cursor-pointer">
        <p className="text-sm text-purple-600">Every 2–3 Weeks</p>
        <p className="text-xl font-semibold text-purple-700">32%</p>
    </div>

    <div className="bg-green-50 p-4 rounded-xl cursor-pointer">
        <p className="text-sm text-green-600">Weekly</p>
        <p className="text-xl font-semibold text-green-700">14%</p>
    </div>

    <div className="bg-gray-100 p-4 rounded-xl cursor-pointer">
        <p className="text-sm text-gray-600">One-time</p>
        <p className="text-xl font-semibold text-gray-700">8%</p>
    </div>

    </div>

    {/* Chart */}
    <div className="bg-white p-6 rounded-xl shadow-sm">
    <h2 className="text-lg font-semibold mb-4">Customer Retention</h2>

    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />

        <Bar dataKey="monthly" fill="#3B82F6" />
        <Bar dataKey="biWeekly" fill="#8B5CF6" />
        <Bar dataKey="weekly" fill="#22C55E" />
        <Bar dataKey="oneTime" fill="#9CA3AF" />
      </BarChart>
    </ResponsiveContainer>
    </div>

    </div>
  );
};

export default Customers;