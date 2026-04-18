import { useNavigate } from "react-router-dom";
import { MdLogout } from "react-icons/md";

const Navbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };
  return (
    <div className="bg-white shadow px-4 pt-4 pb-3 flex items-center justify-between shadow-sm">
      
      {/* Toggle Button (mobile only) */}
      <button
        onClick={toggleSidebar}
        className="md:hidden text-xl"
      >
        ☰
      </button>

      <h1 className="text-2xl font-semibold mx-2">Dashboard</h1>

      <div className="justify-end flex space-x-2 ">
      <img
        src="/favicon.png"
        alt="user"
        className="w-8 h-8 rounded-full"
      />
      <button
        onClick={handleLogout}
        className="text-xl bg-white text-[#3b82f6] px-3 py-2 rounded-full hover:text-red-600"
      >
        <MdLogout />
      </button>
      </div>
    </div>
  );
};

export default Navbar;