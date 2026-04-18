import React, { useState } from "react";
import { FaUsers, FaDollarSign, FaShoppingCart, FaBox } from "react-icons/fa";
import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";
import { orders } from "../data/dummyData";
import PageHeader from "../components/ui/PageHeader";

const Dashboard = () => {
  const growth = "+18%";

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce((acc, o) => {
    const price = parseFloat(o.price.replace("$", ""));
    return acc + price;
  }, 0);

  const topProducts = [
    { name: "Shoes", sales: 120, trend: "up" },
    { name: "Watch", sales: 90, trend: "up" },
    { name: "Bag", sales: 40, trend: "down" },
  ];

  const monthlySales = {
    Nov: 1200,
    Dec: 1800,
    Jan: 2400,
    Feb: 3200,
    Mar: 4100,
    Apr: 5200,
  };
  
  return (
    <div className="p-6 space-y-6">
      
      {/* Page Title */}
      <PageHeader
        title="Dashboard" 
        subtitle="Overview of your store performance" 
      />

      {/* 🔹 Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <StatCard
          title="Total Users"
          value={totalOrders}
          icon={<FaUsers />}
          color="text-blue-500"
        />

        <StatCard
          title="Revenue"
          value={`$${totalRevenue}`}
          icon={<FaDollarSign />}
          color="text-green-500"
        />

        <StatCard
          title="Orders"
          value="320"
          icon={<FaShoppingCart />}
          color="text-yellow-500"
        />

        <StatCard
          title="Products"
          value="85"
          icon={<FaBox />}
          color="text-purple-500"
        />

      </div>

      {/* 🔹 Middle Section (Split) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 ">
        
        {/* 🔷 Chart (3/4) */}
        <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold mb-4">
            Monthly Sales
          </h2>
          <SalesChart />
        </div>

        {/* 🔷 Side Panel (1/4) */}
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold mb-4">
            Top Products
          </h2>

          <div className="space-y-3">
            
            {topProducts.map((p, i) => (
              <div key={i} className="flex justify-between">
                <span>{p.name}</span>
                <span className={p.trend === "up" ? "text-green-500" : "text-red-500"}>
                  {p.sales} {p.trend === "up" ? "↑" : "↓"}
                </span>
              </div>
            ))}

          </div>

          {/* Extra Insight */}
          <div className="mt-6 p-3 bg-gray-100 rounded-lg text-sm">
            <p className="text-gray-500">Growth</p>
            <p className="font-semibold text-green-600">{growth} this month</p>
          </div>

        </div>

      </div>

  

    </div>
  );
};

export default Dashboard;