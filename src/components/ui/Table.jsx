import React from "react";
import Badge from "./Badge";
import toast from "react-hot-toast";

const Table = ({ data, setData }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        
        {/* Header */}
        <thead>
          <tr className="text-gray-500 text-sm border-b">
            <th className="pb-3">Order ID</th>
            <th className="pb-3">Customer</th>
            <th className="pb-3">Product</th>
            <th className="pb-3">Price</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-6 text-gray-400">
                No orders found
              </td>
            </tr>
          ) :(data.map((item, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50 transition duration-200 cursor-pointer"
            >
              <td className="py-3 font-medium">{item.id}</td>
              <td>{item.customer}</td>
              <td>{item.product}</td>
              <td>{item.price}</td>
              <td>
                <Badge
                  status={item.status}
                  onChange={(newStatus) => {
                    setData((prev) =>
                      prev.map((order) =>
                        order.id === item.id
                          ? { ...order, status: newStatus }
                          : order
                      )
                    );
                    toast.success("Order status updated");
                  }}
                />
              </td>
            </tr>
          )))}
        </tbody>

      </table>
    </div>
  );
};

export default Table;