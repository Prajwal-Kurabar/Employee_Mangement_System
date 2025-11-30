import { FaBars, FaUserCircle } from "react-icons/fa";

export default function Navbar({ toggleSidebar }) {
  return (
    <nav className="w-full bg-blue-600 text-white px-4 py-3 flex items-center justify-between shadow">
      <div className="flex items-center gap-3">
        <button
          className="md:hidden"
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <FaBars />
        </button>
        <span className="text-lg font-bold">Employee Management System</span>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <FaUserCircle size={22} />
        <span>Admin</span>
      </div>
    </nav>
  );
}
