import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Navigate, Outlet } from "react-router-dom";

const Layout = () => {
  const [open, setOpen] = useState(false);
  const isAuth = localStorage.getItem("auth");

  if (!isAuth) {
    return <Navigate to="/" />;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      
      {/* ✅ Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-md z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:static md:translate-x-0`}
      >
        <Sidebar />
      </div>

      {/* ✅ Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ✅ Main Content */}
      <div className="flex-1 flex flex-col">
        <Navbar toggleSidebar={() => setOpen(!open)} />

        <main className=" flex-1 overflow-y-auto ">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default Layout;