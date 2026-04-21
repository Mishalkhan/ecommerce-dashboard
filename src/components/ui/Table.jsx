import React from "react";
import Badge from "./Badge";
import toast from "react-hot-toast";

const Table = ({ data, setData }) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left table-auto">
        
        {/* Header */}
        <thead>
          <tr className="text-gray-500 text-sm border-b">
            <th className="pb-3 whitespace-nowrap px-2">Order ID</th>
            <th className="pb-3 whitespace-nowrap px-2">Customer</th>
            <th className="pb-3 whitespace-nowrap px-2 hidden sm:table-cell">Product</th>
            <th className="pb-3 whitespace-nowrap px-2">Price</th>
            <th className="pb-3 whitespace-nowrap px-2">Status</th>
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
              <td className="py-3 font-medium text-center">{item.id}</td>
              <td className="py-3 px-2">{item.customer}</td>
              <td className="px-2 hidden sm:table-cell">{item.product}</td>
              <td className="px-2">{item.price}</td>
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