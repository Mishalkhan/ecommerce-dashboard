import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaShoppingCart, FaBox } from "react-icons/fa";

const Sidebar = () => {
 const linkClass =
  "flex items-center gap-3 p-2 rounded text-sm font-medium transition-all duration-200";

  return (
    <div className="w-64 h-full bg-white shadow-sm flex flex-col">
      
      {/* Header */}
      <div className="p-4 text-xl font-bold shadow-sm">
        Admin Panel
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2 flex-1">
        
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `${linkClass} ${
              isActive
                ? "bg-blue-100 text-blue-600"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <FaTachometerAlt /> Dashboard
        </NavLink>

        <NavLink
          to="orders"
          className={({ isActive }) =>
            `${linkClass} ${
              isActive
                ? "bg-blue-100 text-blue-600"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <FaShoppingCart /> Orders
        </NavLink>

        <NavLink
          to="products"
          className={({ isActive }) =>
            `${linkClass} ${
              isActive
                ? "bg-blue-100 text-blue-600"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <FaBox /> Products
        </NavLink>

        <NavLink
          to="customers"
          className={({ isActive }) =>
            `${linkClass} ${
              isActive
                ? "bg-blue-100 text-blue-600"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <FaUsers /> Customers
        </NavLink>

      </nav>

      {/* Copyright */}
      <div className="p-4 border-t text-xs text-gray-400 text-center">
        © {new Date().getFullYear()} M. Khan — All rights reserved
      </div>
    </div>
  );
};

export default Sidebar;