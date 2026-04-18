import React, { useEffect, useState } from "react";
import Table from "../components/ui/Table";
import { orders as initialOrders } from "../data/dummyData";
import PageHeader from "../components/ui/PageHeader";

const Orders = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  
  const filteredOrders =
  orders
    .filter((order) =>
      filter === "All" ? true : order.status === filter
    )
    .filter((order) =>
      order.customer.toLowerCase().includes(search.toLowerCase())
    );

    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredOrders.slice(
      startIndex,
      startIndex + itemsPerPage
    );
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

    const handlePageChange = (page) => {
      if (page < 1 || page > totalPages) return;
      setCurrentPage(page);
    };

    useEffect(() => {
    setCurrentPage(1);
    }, [filter, search]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">

    {/* Header */}
    <PageHeader
    title="Orders"
    subtitle="Manage and track customer orders"
    />
        
    {/* Search */}
    <input
        type="text"
        placeholder="Search customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-3 py-2 border rounded-lg w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 focus:ring-offset-0 "
    /> 
    
        {/* 🔷 Filters */}        

        <div className="flex gap-3 flex-wrap">
            {["All", "Pending", "Delivered", "Shipped", "Cancelled"].map((status) => (
            <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-1 rounded-full text-sm transition cursor-pointer
                ${
                    filter === status
                    ? "bg-blue-600 text-white hover:bg-blue-700 transition duration-200"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
                }`}
            >
                {status}
            </button>
            ))}
        </div>

    {/* 🔷 Table */}
    <div className="bg-white p-5 rounded-xl shadow-md">
        <Table data={paginatedData} setData={setOrders} />
    </div>


    <div className="flex items-center justify-between mt-4">
    
        {/* Prev */}
        <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded cursor-pointer ${
            currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
        >
            Prev
        </button>

        {/* Page Numbers */}
        <div className="flex gap-2">
            {[...Array(totalPages)].map((_, index) => (
            <button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className={`px-3 py-1 rounded transition duration-200 hover:scale-105 cursor-pointer ${
                currentPage === index + 1
                    ? "bg-blue-600 text-white hover:bg-blue-700 transition duration-200"
                    : "bg-gray-100 hover:bg-gray-200 transition"
                }`}
            >
                {index + 1}
            </button>
            ))}
        </div>

        {/* Next */}
        <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded cursor-pointer ${
            currentPage === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
        >
            Next
        </button>

        </div>

    </div>
    
    
  );
};

export default Orders;