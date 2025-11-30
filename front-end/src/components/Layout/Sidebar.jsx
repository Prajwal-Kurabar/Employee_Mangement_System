import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ open }) {
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/employees", label: "Employee Management" },
    { to: "/attendance", label: "Attendance Management" },
    { to: "/salary", label: "Salary Management" },
    { to: "/audit", label: "Audit Logs" },
  ];

  return (
    <aside
      className={`bg-gray-900 text-gray-100 w-64 h-screen fixed top-0 left-0 z-40 transform transition-transform duration-200 
      ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
    >
      <div className="p-4 font-bold text-lg border-b border-gray-700">
        EMS Admin
      </div>
      <nav className="p-3 flex flex-col gap-1 text-sm">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-3 py-2 rounded-md hover:bg-gray-800 ${
              pathname === link.to ? "bg-blue-600 text-white" : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
