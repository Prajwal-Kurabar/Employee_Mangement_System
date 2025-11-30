import { useState } from "react";
import { salaryService } from "../../services/employeeService";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";

export default function SalaryStats() {
  const [filters, setFilters] = useState({ month: "", year: "" });
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const years = [2024, 2025, 2026];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((f) => ({ ...f, [name]: value }));
  };

  const handleShow = async () => {
    if (!filters.month || !filters.year) {
      setError("Month and year are required");
      return;
    }
    try {
      setError("");
      setLoading(true);
      const res = await salaryService.getSalaryStats(
        filters.month,
        filters.year
      );
      setStats(res.data || null);
    } catch {
      setError("Failed to load statistics");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-3">Salary Statistics</h3>
      <ErrorMessage message={error} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <select
          name="month"
          value={filters.month}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">Month</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <select
          name="year"
          value={filters.year}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">Year</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        <Button onClick={handleShow}>Show Statistics</Button>
      </div>
      <Loading isVisible={loading} />
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Total Gross Salary</p>
            <p className="font-semibold">{stats.totalGrossSalary}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Total Deductions</p>
            <p className="font-semibold">{stats.totalDeductions}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Total Net Salary</p>
            <p className="font-semibold">{stats.totalNetSalary}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Processed Count</p>
            <p className="font-semibold">{stats.processedCount}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Average Net Salary</p>
            <p className="font-semibold">{stats.averageNetSalary}</p>
          </div>
        </div>
      )}
    </div>
  );
}
