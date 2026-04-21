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
    const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 4) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
        pages.push(1);

        if (currentPage > 2) pages.push("...");

        if (currentPage !== 1 && currentPage !== totalPages) {
        pages.push(currentPage);
        }

        if (currentPage < totalPages - 1) pages.push("...");

        pages.push(totalPages);
    }

    return pages;
    };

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
        <div className="flex gap-2 overflow-x-auto max-w-[200px] sm:max-w-full">

        {getPageNumbers().map((page, index) =>
            page === "..." ? (
            <span key={index} className="px-2 text-gray-400">
                ...
            </span>
            ) : (
            <button
                key={index}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-1 rounded text-sm ${
                currentPage === page
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100"
                }`}
            >
                {page}
            </button>
            )
        )}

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