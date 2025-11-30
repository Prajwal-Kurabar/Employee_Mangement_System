import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex">
      <Sidebar open={sidebarOpen} />
      <div className="flex flex-col flex-1 min-h-screen md:ml-64">
        <Navbar toggleSidebar={() => setSidebarOpen((v) => !v)} />
        <main className="p-4 md:p-6 bg-gray-100 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
