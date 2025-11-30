import { useState } from "react";
import SalaryForm from "../components/Salary/SalaryForm";
import SalaryHistory from "../components/Salary/SalaryHistory";
import SalaryReport from "../components/Salary/SalaryReport";
import SalaryStats from "../components/Salary/SalaryStats";

export default function SalaryPage() {
  const [activeTab, setActiveTab] = useState("process");

  const tabs = [
    { id: "process", label: "Process Salary" },
    { id: "history", label: "Salary History" },
    { id: "report", label: "Department Report" },
    { id: "stats", label: "Monthly Statistics" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Salary Management</h2>
      <div className="mb-4 border-b border-gray-200">
        <nav className="flex gap-4 text-sm">
          {tabs.map((tab) => (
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

      {activeTab === "process" && <SalaryForm />}
      {activeTab === "history" && <SalaryHistory />}
      {activeTab === "report" && <SalaryReport />}
      {activeTab === "stats" && <SalaryStats />}
    </div>
  );
}
