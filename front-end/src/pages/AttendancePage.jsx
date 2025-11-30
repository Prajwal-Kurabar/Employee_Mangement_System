import AttendanceForm from "../components/Attendance/AttendanceForm";
import AttendanceReport from "../components/Attendance/AttendanceReport";
import DepartmentStats from "../components/Attendance/DepartmentStats";
import { useState } from "react";

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState("mark");

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Attendance Management</h2>

      <div className="mb-4 border-b border-gray-200">
        <nav className="flex gap-4 text-sm">
          {[
            { id: "mark", label: "Mark Attendance" },
            { id: "report", label: "Attendance Report" },
            { id: "stats", label: "Department Statistics" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600 font-semibold"
                  : "border-transparent text-gray-500"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === "mark" && <AttendanceForm />}
      {activeTab === "report" && <AttendanceReport />}
      {activeTab === "stats" && <DepartmentStats />}
    </div>
  );
}
