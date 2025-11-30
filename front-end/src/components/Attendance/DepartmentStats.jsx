import { useState } from "react";
import { attendanceService } from "../../services/employeeService";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";

export default function DepartmentStats() {
  const [filters, setFilters] = useState({
    departmentId: "",
    from: "",
    to: "",
  });
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((f) => ({ ...f, [name]: value }));
  };

  const handleGenerate = async () => {
    if (!filters.departmentId || !filters.from || !filters.to) {
      setError("Department and date range are required");
      return;
    }
    try {
      setError("");
      setLoading(true);
      const res = await attendanceService.getDepartmentStats(
        filters.departmentId,
        filters.from,
        filters.to
      );
      setRows(res.data || []);
    } catch {
      setError("Failed to load department statistics");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-3">Department Attendance Statistics</h3>
      <ErrorMessage message={error} />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <input
          type="number"
          name="departmentId"
          placeholder="Department ID"
          value={filters.departmentId}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <input
          type="date"
          name="from"
          value={filters.from}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <input
          type="date"
          name="to"
          value={filters.to}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <Button onClick={handleGenerate}>Generate</Button>
      </div>
      <Loading isVisible={loading} />
      <div className="overflow-x-auto">
        <table className="text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th>Employee</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Half Day</th>
              <th>Present %</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loading && (
              <tr>
                <td colSpan={5} className="py-3 text-center text-xs">
                  No data
                </td>
              </tr>
            )}
            {rows.map((row, idx) => (
              <tr key={idx} className="border-t">
                <td>{row.employeeName || row.employee}</td>
                <td>{row.present}</td>
                <td>{row.absent}</td>
                <td>{row.halfDay}</td>
                <td>{row.presentPercentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
